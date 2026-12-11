/*
 * tests/revision.test.js
 * Vérifie la nouvelle route /api/revision utilisée par la page à quatre niveaux.
 *
 * On démarre le vrai serveur sur un port temporaire, comme le ferait le
 * navigateur. La base est aussi temporaire : les vrais comptes ne sont jamais
 * touchés. Le but est de contrôler trois choses :
 *   1. la réponse contient les 8 matières et les 37 modules ;
 *   2. chaque état (offert, réservé, progression, à venir) est correct ;
 *   3. aucun contenu de quiz ou de TD ne fuit dans cette réponse.
 */

const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const bcrypt = require("bcrypt");
const { once } = require("node:events");

const dossierTemporaire = fs.mkdtempSync(path.join(os.tmpdir(), "p13-revision-"));
process.env.DB_PATH = path.join(dossierTemporaire, "revision.db");
process.env.SESSION_SECRET = "cle-de-test-revision-123456789";

const base = require("../db/connexion");
const { initialiserContenu } = require("../scripts/init-contenu");
const app = require("../server");

const MOT_DE_PASSE = "motdepasse123";
const WHATSAPP_SANS_ABO = "+221770002001";
const WHATSAPP_AVEC_ABO = "+221770002002";
const WHATSAPP_AVANCE = "+221770002003";

let serveur;
let url;
let cookieSansAbo;
let cookieAvecAbo;
let cookieAvance;

// Les trois premiers modules d'algorithmique servent à tous les cas :
// m1 est offert, m2 est payant, m3 n'a pas de contenu publié.
let m1;
let m2;
let m3;

async function connecter(whatsapp) {
  const reponse = await fetch(`${url}/api/connexion`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ whatsapp, mot_de_passe: MOT_DE_PASSE }),
  });
  assert.equal(reponse.status, 200, "connexion de test impossible");
  return reponse.headers.getSetCookie()[0].split(";")[0];
}

async function api(chemin, options = {}) {
  const enTetes = { Accept: "application/json" };
  if (options.cookie) {
    enTetes.Cookie = options.cookie;
  }
  const reponse = await fetch(`${url}${chemin}`, {
    method: options.method || "GET",
    headers: enTetes,
  });
  const donnees = await reponse.json().catch(() => ({}));
  return { reponse, donnees };
}

// Crée une ligne de contenu publiée et le quiz/TD correspondant. La route de
// révision ne lit que le statut et le nombre de lignes : le contenu détaillé
// n'est pas nécessaire pour ce test.
function publier(module, type) {
  base
    .prepare(
      `INSERT INTO contenus (module_id, type, statut)
       VALUES (?, ?, 'publie')
       ON CONFLICT(module_id, type) DO UPDATE SET statut = 'publie'`
    )
    .run(module.id, type);

  if (type === "quiz") {
    base
      .prepare("INSERT OR IGNORE INTO quiz (module_id, titre) VALUES (?, ?)")
      .run(module.id, `Quiz ${module.titre}`);
  } else {
    base
      .prepare("INSERT OR IGNORE INTO td (module_id, titre) VALUES (?, ?)")
      .run(module.id, `TD ${module.titre}`);
  }
}

function creerUtilisateur(whatsapp, hache) {
  base
    .prepare(
      `INSERT INTO users (pseudo, whatsapp, mot_de_passe_hache, statut, role)
       VALUES (?, ?, ?, 'valide', 'etudiant')`
    )
    .run(`Eleve${whatsapp.slice(-3)}`, whatsapp, hache);
  return base.prepare("SELECT * FROM users WHERE whatsapp = ?").get(whatsapp);
}

function abonner(utilisateurId, offreId) {
  base
    .prepare(
      `INSERT INTO abonnements
         (utilisateur_id, offre_id, date_debut, date_fin, statut)
       VALUES (?, ?, '2026-01-01', '2030-01-01', 'actif')`
    )
    .run(utilisateurId, offreId);
}

function trouverModule(donnees, slug) {
  const matiere = donnees.matieres.find((element) => element.slug === "algorithmique");
  assert.ok(matiere, "matière algorithmique absente");
  const module = matiere.modules.find((element) => element.slug === slug);
  assert.ok(module, `module ${slug} absent`);
  return module;
}

test.before(async function () {
  initialiserContenu(base);

  const matiere = base
    .prepare("SELECT id FROM matieres WHERE slug = 'algorithmique'")
    .get();
  const modules = base
    .prepare(
      "SELECT * FROM modules WHERE matiere_id = ? ORDER BY ordre_affichage"
    )
    .all(matiere.id);

  m1 = modules[0];
  m2 = modules[1];
  m3 = modules[2];

  // m1 et m2 ont un quiz et un TD publiés ; m3 reste sans contenu publié.
  publier(m1, "quiz");
  publier(m1, "td");
  publier(m2, "quiz");
  publier(m2, "td");

  const hache = bcrypt.hashSync(MOT_DE_PASSE, 4);
  const sansAbo = creerUtilisateur(WHATSAPP_SANS_ABO, hache);
  const avecAbo = creerUtilisateur(WHATSAPP_AVEC_ABO, hache);
  const avance = creerUtilisateur(WHATSAPP_AVANCE, hache);

  const offre1000 = base
    .prepare("SELECT id FROM offres WHERE prix_fcfa = 1000")
    .get();
  abonner(avecAbo.id, offre1000.id);
  abonner(avance.id, offre1000.id);

  // L'étudiant "avancé" a déjà validé le quiz du module 1 : le module 2 doit
  // donc s'ouvrir pour lui, et le module 1 doit afficher « Réussi ».
  base
    .prepare(
      `INSERT INTO tentatives_quiz
         (utilisateur_id, module_id, numero_tentative, questions_json,
          score, total, reussi, valide_module)
       VALUES (?, ?, 1, '[]', 15, 20, 1, 1)`
    )
    .run(avance.id, m1.id);

  serveur = app.listen(0);
  await once(serveur, "listening");
  url = `http://127.0.0.1:${serveur.address().port}`;

  cookieSansAbo = await connecter(WHATSAPP_SANS_ABO);
  cookieAvecAbo = await connecter(WHATSAPP_AVEC_ABO);
  cookieAvance = await connecter(WHATSAPP_AVANCE);

  // On garde une référence pour éviter un faux avertissement de variable
  // inutilisée : "sansAbo" sert plus bas par son cookie.
  assert.equal(sansAbo.statut, "valide");
});

test.after(async function () {
  if (serveur) {
    await new Promise((resoudre) => serveur.close(resoudre));
  }
  base.close();
  fs.rmSync(dossierTemporaire, { recursive: true, force: true });
});

test("la route de révision répond avec les 8 matières et les 37 modules", async function () {
  const { reponse, donnees } = await api("/api/revision");
  assert.equal(reponse.status, 200);
  assert.equal(donnees.matieres.length, 8);

  const totalModules = donnees.matieres.reduce(function (total, matiere) {
    return total + matiere.modules.length;
  }, 0);
  assert.equal(totalModules, 37);

  // La réponse ne contient que des métadonnées : jamais de questions ni de
  // correction. On vérifie aussi le texte brut au cas où un champ serait glissé
  // dans un sous-objet.
  const brut = JSON.stringify(donnees);
  assert.equal(brut.includes("contenuHtml"), false);
  assert.equal(brut.includes("questions_json"), false);
  assert.equal(brut.includes("correction"), false);
});

test("un visiteur anonyme voit les modules mais tout est verrouillé", async function () {
  const { reponse, donnees } = await api("/api/revision");
  assert.equal(reponse.status, 200);

  const module = trouverModule(donnees, m1.slug);
  assert.equal(module.quiz.etat, "verrouille");
  assert.equal(module.quiz.motif, "non_connecte");
  assert.equal(module.quiz.accessible, false);
  assert.equal(module.td.etat, "verrouille");
  assert.equal(module.td.motif, "non_connecte");
});

test("sans abonnement, le module offert est ouvert et le suivant est réservé", async function () {
  const { reponse, donnees } = await api("/api/revision", {
    cookie: cookieSansAbo,
  });
  assert.equal(reponse.status, 200);

  const offert = trouverModule(donnees, m1.slug);
  assert.equal(offert.quiz.etat, "disponible");
  assert.equal(offert.quiz.motif, "ok");
  assert.equal(offert.quiz.accessible, true);
  assert.equal(offert.td.etat, "disponible");

  const payant = trouverModule(donnees, m2.slug);
  assert.equal(payant.quiz.etat, "reserve");
  assert.equal(payant.quiz.motif, "offre");
  assert.equal(payant.quiz.accessible, false);
  assert.ok(payant.quiz.offres.length > 0);

  // L'offre à 500 F ouvre les quiz, pas les TD : la liste des offres proposées
  // doit donc être différente entre les deux types.
  assert.equal(payant.td.etat, "reserve");
  assert.equal(payant.td.motif, "offre");
  assert.ok(payant.td.offres.length < payant.quiz.offres.length);
});

test("avec abonnement, la progression verrouille le module suivant", async function () {
  const { reponse, donnees } = await api("/api/revision", {
    cookie: cookieAvecAbo,
  });
  assert.equal(reponse.status, 200);

  const premier = trouverModule(donnees, m1.slug);
  assert.equal(premier.quiz.etat, "disponible");

  // m2 est payant et le quiz de m1 n'est pas encore validé : l'état doit parler
  // de progression, pas d'offre, puisque l'abonnement est actif.
  const deuxieme = trouverModule(donnees, m2.slug);
  assert.equal(deuxieme.quiz.etat, "verrouille");
  assert.equal(deuxieme.quiz.motif, "progression");
  assert.equal(deuxieme.quiz.offres.length, 0);
  assert.equal(deuxieme.quiz.modulePrecedent, m1.slug);
  assert.equal(deuxieme.td.etat, "verrouille");
  assert.equal(deuxieme.td.motif, "progression");

  // m3 n'a pas de contenu publié : "à venir" doit gagner sur la progression.
  const troisieme = trouverModule(donnees, m3.slug);
  assert.equal(troisieme.quiz.etat, "a_venir");
  assert.equal(troisieme.quiz.motif, "contenu");
  assert.equal(troisieme.quiz.accessible, false);
});

test("un module validé affiche son score et ouvre le module suivant", async function () {
  const { reponse, donnees } = await api("/api/revision", {
    cookie: cookieAvance,
  });
  assert.equal(reponse.status, 200);

  const premier = trouverModule(donnees, m1.slug);
  assert.equal(premier.quiz.etat, "reussi");
  assert.equal(premier.quiz.accessible, true);
  assert.equal(premier.quiz.meilleurScore, 15);
  assert.equal(premier.reussi, true);

  const deuxieme = trouverModule(donnees, m2.slug);
  assert.equal(deuxieme.quiz.etat, "disponible");
  assert.equal(deuxieme.quiz.motif, "ok");
  assert.equal(deuxieme.quiz.accessible, true);
  assert.equal(deuxieme.td.etat, "disponible");
});
