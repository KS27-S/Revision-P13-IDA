/*
 * routes/contenu.js
 * Petites APIs de lecture utilisées par les pages : la liste des offres et
 * l'état (disponible / verrouillé) des modules de revision.html.
 *
 * Aucun contenu payant n'est envoyé ici : ce sont uniquement des informations
 * publiques ou des réponses calculées par peutAcceder côté serveur.
 */

const express = require("express");
const base = require("../db/connexion");
const { peutAcceder } = require("../services/acces");
const {
  ajouterEtatsProgression,
  verifierProgression,
  meilleurScore,
  estModuleValide,
} = require("../services/progression");

const router = express.Router();

// Les offres sont affichées quand un accès est refusé ("proposition de
// s'abonner") et peuvent aussi servir plus tard sur la page des offres.
router.get("/offres", (req, res) => {
  try {
    const offres = base
      .prepare(
        `SELECT id, slug, nom, prix_fcfa, duree_mois, inclut_quiz, inclut_rappel,
                inclut_td, messages_ia_par_jour
         FROM offres ORDER BY prix_fcfa`
      )
      .all();
    return res.json({ offres });
  } catch (erreur) {
    return res.status(500).json({ erreur: "Erreur interne du serveur." });
  }
});

/*
 * revision.html possède déjà ses 8 cartes et ses 37 lignes de modules en HTML.
 * Cette route ne remplace pas le HTML : elle fournit seulement l'état de chaque
 * module. Le front se contente de recopier cette réponse dans data-etat.
 *
 * On teste le type "quiz" car la page Révision mène aux quiz/TD. Les rappels ont
 * leur propre contrôle dans /api/rappels (une offre à 500 F n'inclut pas les
 * rappels, mais inclut les quiz).
 */
router.get("/modules-etats", (req, res) => {
  try {
    const modules = base
      .prepare(
        `SELECT m.id, m.slug, m.titre, m.offert, m.matiere_id, m.ordre_affichage,
                mat.slug AS matiere_slug
         FROM modules m JOIN matieres mat ON mat.id = m.matiere_id
         ORDER BY mat.ordre_affichage, m.ordre_affichage`
      )
      .all();

    const etats = ajouterEtatsProgression(
      base,
      req.utilisateur,
      modules
    ).map(function (module) {
      const acces = peutAcceder(req.utilisateur, module, "quiz");
      return {
        id: module.id,
        matiereSlug: module.matiere_slug,
        moduleSlug: module.slug,
        offert: Boolean(module.offert),
        // "etat" garde son ancien sens (offre/abonnement) pour ne rien casser.
        etat: acces.autorise ? "disponible" : "verrouille",
        // "debloque" ajoute la progression demandée par le cahier.
        debloque: module.debloque,
        progressionRaison: module.progressionRaison,
        meilleurScore: module.meilleurScore,
      };
    });

    return res.json({ modules: etats });
  } catch (erreur) {
    return res.status(500).json({ erreur: "Erreur interne du serveur." });
  }
});

/*
 * Construit l'état affiché pour UN type de contenu (quiz ou TD).
 *
 * Pourquoi cette fonction est côté serveur : le navigateur ne doit jamais
 * décider seul si un module est ouvert. Il reçoit ici un état déjà calculé :
 *  - "reussi"      : quiz accessible et module validé (score >= 10/20) ;
 *  - "disponible"  : accessible et cliquable ;
 *  - "verrouille"  : bloqué par la progression ou par le compte ;
 *  - "reserve"     : bloqué par l'offre (réservé aux abonnés) ;
 *  - "a_venir"     : le contenu n'est pas encore publié.
 */
function etatTypeContenu(type, publie, acces, progression, estValide, score) {
  const nomContenu = type === "quiz" ? "Ce quiz" : "Ce TD";

  // Aucun contenu en base : inutile de parler d'abonnement, il n'y a rien à ouvrir.
  if (!publie) {
    return {
      etat: "a_venir",
      accessible: false,
      motif: "contenu",
      raison: `${nomContenu} n'est pas encore publié.`,
      offres: [],
      meilleurScore: null,
    };
  }

  // L'offre/le compte passe en premier, comme dans les routes de quiz et de TD.
  if (!acces.autorise) {
    return {
      // "offre" devient "reserve" : le front peut afficher « Réservé aux abonnés ».
      etat: acces.motif === "offre" ? "reserve" : "verrouille",
      accessible: false,
      motif: acces.motif || "refuse",
      raison: acces.raison,
      offres: acces.offres || [],
      meilleurScore: type === "quiz" ? score : null,
    };
  }

  // Ensuite seulement la progression (module précédent validé).
  if (!progression.autorise) {
    return {
      etat: "verrouille",
      accessible: false,
      motif: "progression",
      raison: progression.raison,
      modulePrecedent: progression.modulePrecedent || null,
      offres: [],
      meilleurScore: type === "quiz" ? score : null,
    };
  }

  // Tout est ouvert. Un quiz déjà validé s'affiche « Réussi » avec son score.
  const reussi = type === "quiz" && estValide;
  return {
    etat: reussi ? "reussi" : "disponible",
    accessible: true,
    motif: "ok",
    raison: "",
    offres: [],
    meilleurScore: type === "quiz" ? score : null,
  };
}

/*
 * Route utilisée par la nouvelle page revision.html.
 * Elle renvoie uniquement des titres et des états : jamais l'énoncé d'un quiz,
 * jamais la solution d'un TD. Le contenu reste protégé par /api/quiz et /api/td.
 *
 * Elle est publique (comme l'ancienne /api/modules-etats) : un visiteur peut
 * voir la liste des matières, mais tous les modules lui sont naturellement
 * verrouillés par peutAcceder.
 */
router.get("/revision", (req, res) => {
  try {
    const lignes = base
      .prepare(
        `SELECT mat.id AS matiere_id,
                mat.slug AS matiere_slug,
                mat.nom AS matiere_nom,
                mat.ordre_affichage AS matiere_ordre,
                m.id AS module_id,
                m.slug AS module_slug,
                m.titre AS module_titre,
                m.ordre_affichage,
                m.offert,
                cq.statut AS quiz_statut,
                ct.statut AS td_statut,
                (SELECT COUNT(*) FROM quiz q WHERE q.module_id = m.id) AS a_quiz,
                (SELECT COUNT(*) FROM td t WHERE t.module_id = m.id) AS a_td
         FROM matieres mat
         LEFT JOIN modules m ON m.matiere_id = mat.id
         LEFT JOIN contenus cq ON cq.module_id = m.id AND cq.type = 'quiz'
         LEFT JOIN contenus ct ON ct.module_id = m.id AND ct.type = 'td'
         ORDER BY mat.ordre_affichage, m.ordre_affichage`
      )
      .all();

    // On regroupe les lignes par matière pour éviter au navigateur de le faire.
    const parSlug = new Map();
    const matieres = [];

    lignes.forEach(function (ligne) {
      let matiere = parSlug.get(ligne.matiere_slug);
      if (!matiere) {
        matiere = {
          slug: ligne.matiere_slug,
          nom: ligne.matiere_nom,
          ordre: ligne.matiere_ordre,
          compteurs: { quiz: 0, td: 0, total: 0 },
          modules: [],
        };
        parSlug.set(ligne.matiere_slug, matiere);
        matieres.push(matiere);
      }

      // LEFT JOIN : une matière sans module produit une ligne vide, à ignorer.
      if (!ligne.module_id) {
        return;
      }

      const quizPublie =
        ligne.quiz_statut === "publie" && Number(ligne.a_quiz) > 0;
      const tdPublie = ligne.td_statut === "publie" && Number(ligne.a_td) > 0;

      matiere.compteurs.total += 1;
      if (quizPublie) {
        matiere.compteurs.quiz += 1;
      }
      if (tdPublie) {
        matiere.compteurs.td += 1;
      }

      const progression = verifierProgression(base, req.utilisateur, ligne);
      const estValide = req.utilisateur
        ? estModuleValide(base, req.utilisateur.id, ligne.module_id)
        : false;
      const score = req.utilisateur
        ? meilleurScore(base, req.utilisateur.id, ligne.module_id)
        : null;

      const accesQuiz = peutAcceder(req.utilisateur, ligne, "quiz");
      const accesTd = peutAcceder(req.utilisateur, ligne, "td");

      matiere.modules.push({
        slug: ligne.module_slug,
        titre: ligne.module_titre,
        ordre: ligne.ordre_affichage,
        offert: Boolean(ligne.offert),
        meilleurScore: score,
        reussi: estValide,
        quiz: etatTypeContenu(
          "quiz",
          quizPublie,
          accesQuiz,
          progression,
          estValide,
          score
        ),
        td: etatTypeContenu(
          "td",
          tdPublie,
          accesTd,
          progression,
          estValide,
          score
        ),
      });
    });

    return res.json({ matieres });
  } catch (erreur) {
    return res.status(500).json({ erreur: "Erreur interne du serveur." });
  }
});

module.exports = router;
