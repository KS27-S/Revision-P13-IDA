/*
 * revision.js
 * Pilote la page revision.html sans recharger le navigateur.
 *
 * Les quatre niveaux :
 *   1. #/                                  -> la grille des matières ;
 *   2. #/matiere/algorithmique             -> le choix Quiz ou TD ;
 *   3. #/matiere/algorithmique/quiz        -> la liste des modules ;
 *   4. quiz.html?matiere=...&module=...    -> le moteur de quiz existant
 *      (ou td.html pour un TD).
 *
 * Pourquoi des adresses (#/...) : le bouton « Précédent » du navigateur et le
 * partage d'un lien fonctionnent naturellement. Le dernier niveau utilise les
 * pages quiz.html et td.html déjà écrites : on ne réécrit pas le moteur.
 *
 * Règle importante : ce fichier n'a AUCUNE règle d'accès. Il affiche seulement
 * les états renvoyés par /api/revision. C'est le serveur qui décide si un module
 * est ouvert, verrouillé, réservé aux abonnés ou déjà réussi.
 */

// Repères fixes dans le HTML (voir revision.html).
const zoneRevision = document.getElementById("zone-revision");
const filAriane = document.getElementById("fil-ariane");

// Ces deux variables sont remplies au démarrage par chargerDonnees().
let catalogue = null;
let imagesParNom = {};

// Couleurs de secours quand une matière n'a pas d'image : on réutilise la
// palette du site, sans dépendre d'un fichier supplémentaire.
const COULEURS_SECOURS = [
  "#0788d9",
  "#204050",
  "#e08020",
  "#10a040",
  "#0b9fd6",
  "#a85a0b",
  "#056aa8",
  "#176b3a",
];

// Retient le menu de raccourcis actuellement ouvert, pour pouvoir le fermer.
let menuActif = null;

/* --------------------------------------------------------------------------
 * Petites fabriques d'éléments : elles évitent de répéter createElement.
 * ------------------------------------------------------------------------ */

function creer(balise, classe, texte) {
  const element = document.createElement(balise);
  if (classe) {
    element.className = classe;
  }
  if (texte !== undefined) {
    element.textContent = texte;
  }
  return element;
}

function creerLien(texte, href, classe) {
  const lien = creer("a", classe, texte);
  lien.href = href;
  return lien;
}

// Décode un morceau d'adresse sans casser la page si le lien est mal encodé.
function decoderMorceau(morceau) {
  try {
    return decodeURIComponent(morceau);
  } catch (erreur) {
    return morceau;
  }
}

/* --------------------------------------------------------------------------
 * Images des matières : une image si le fichier public/images-matieres.json la
 * cite, sinon un fond coloré avec l'initiale.
 * ------------------------------------------------------------------------ */

function creerInitiale(matiere) {
  const initiale = creer(
    "span",
    "visuel-matiere__initiale",
    (matiere.nom || "?").trim().charAt(0).toUpperCase()
  );
  initiale.setAttribute("aria-hidden", "true");
  return initiale;
}

// Petite pastille sombre avec une icône d'engrenage (SVG décoratif).
function creerEngrenage() {
  const pastille = creer("span", "carte-matiere__engrenage");
  pastille.setAttribute("aria-hidden", "true");
  // Le SVG est une constante écrite ici : aucun contenu extérieur n'est injecté.
  pastille.innerHTML =
    '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" ' +
    'stroke="currentColor" stroke-width="1.8" stroke-linecap="round" ' +
    'stroke-linejoin="round"><circle cx="12" cy="12" r="3"></circle>' +
    '<path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"></path></svg>';
  return pastille;
}

/*
 * Construit le visuel d'une matière.
 * classeConteneur : "carte-matiere__media" (grande image) ou
 *                   "entete-matiere__media" (petite image du niveau 2).
 * avecEngrenage  : vrai seulement pour les cartes du niveau 1.
 */
function creerVisuel(matiere, index, classeConteneur, avecEngrenage) {
  const conteneur = creer("div", `visuel-matiere ${classeConteneur}`);
  conteneur.style.backgroundColor =
    COULEURS_SECOURS[index % COULEURS_SECOURS.length];

  const fichier = imagesParNom[matiere.nom];
  if (fichier) {
    const image = creer("img", "visuel-matiere__image");
    // encodeURI gère les espaces et les accents des noms de fichiers.
    image.src = encodeURI(`image/${fichier}`);
    image.alt = `Illustration de la matière ${matiere.nom}`;
    image.loading = "lazy";
    // Si le fichier est introuvable, on remplace l'image par l'initiale.
    image.addEventListener("error", function () {
      image.remove();
      conteneur.appendChild(creerInitiale(matiere));
    });
    conteneur.appendChild(image);
  } else {
    conteneur.appendChild(creerInitiale(matiere));
  }

  if (avecEngrenage) {
    conteneur.appendChild(creerEngrenage());
  }
  return conteneur;
}

/* --------------------------------------------------------------------------
 * Niveau 1 : la grille des cartes de matières.
 * ------------------------------------------------------------------------ */

function fermerMenus() {
  if (!menuActif) {
    return;
  }
  menuActif.liste.hidden = true;
  menuActif.bouton.setAttribute("aria-expanded", "false");
  menuActif = null;
}

function basculerMenu(bouton, liste) {
  const doitOuvrir = liste.hidden;
  fermerMenus();

  if (!doitOuvrir) {
    return;
  }

  liste.hidden = false;
  bouton.setAttribute("aria-expanded", "true");
  menuActif = { bouton, liste };

  // On place le focus sur le premier raccourci : au clavier, on peut ensuite
  // passer de « Quiz » à « TD » avec Tab, puis fermer avec Échap.
  const premierLien = liste.querySelector("a");
  if (premierLien) {
    premierLien.focus();
  }
}

function creerMenuRaccourcis(matiere) {
  const conteneur = creer("div", "carte-matiere__menu");
  const idMenu = `menu-raccourcis-${matiere.slug}`;

  const bouton = creer("button", "bouton-raccourcis", "⋮");
  bouton.type = "button";
  bouton.setAttribute("aria-expanded", "false");
  bouton.setAttribute("aria-controls", idMenu);
  bouton.setAttribute(
    "aria-label",
    `Afficher les raccourcis Quiz et TD de ${matiere.nom}`
  );

  const liste = creer("ul", "menu-raccourcis");
  liste.id = idMenu;
  liste.hidden = true;

  const slug = encodeURIComponent(matiere.slug);
  const itemQuiz = creer("li");
  const lienQuiz = creerLien("Quiz", `#/matiere/${slug}/quiz`);
  itemQuiz.appendChild(lienQuiz);

  const itemTd = creer("li");
  const lienTd = creerLien("TD", `#/matiere/${slug}/td`);
  itemTd.appendChild(lienTd);

  liste.appendChild(itemQuiz);
  liste.appendChild(itemTd);

  bouton.addEventListener("click", function (evenement) {
    // On empêche le clic de remonter jusqu'au lien invisible qui couvre la
    // carte : sans cela, cliquer sur ⋮ ouvrirait aussi la page de la matière.
    evenement.preventDefault();
    evenement.stopPropagation();
    basculerMenu(bouton, liste);
  });

  conteneur.appendChild(bouton);
  conteneur.appendChild(liste);
  return conteneur;
}

function creerCarteMatiere(matiere, index) {
  const carte = creer("article", "carte-matiere");
  carte.dataset.matiere = matiere.slug;

  carte.appendChild(
    creerVisuel(matiere, index, "carte-matiere__media", true)
  );

  const corps = creer("div", "carte-matiere__corps");
  const titre = creer("h2", "carte-matiere__titre");
  const lienTitre = creerLien(
    matiere.nom,
    `#/matiere/${encodeURIComponent(matiere.slug)}`,
    "carte-matiere__lien"
  );
  // Grâce au CSS, ce lien s'étend sur toute la carte : on peut cliquer
  // n'importe où, et le clavier s'arrête une seule fois sur la carte.
  titre.appendChild(lienTitre);
  corps.appendChild(titre);

  const nombre = matiere.compteurs.total;
  const mot = nombre > 1 ? "modules" : "module";
  corps.appendChild(
    creer(
      "p",
      "carte-matiere__meta",
      `${nombre} ${mot} · Quiz et TD`
    )
  );

  corps.appendChild(creerMenuRaccourcis(matiere));
  carte.appendChild(corps);
  return carte;
}

function rendreAccueil() {
  fermerMenus();
  zoneRevision.replaceChildren();

  const entete = creer("div", "terms-header");
  entete.appendChild(creer("h1", "", "Révision P13 IDA"));
  entete.appendChild(
    creer(
      "p",
      "terms-intro",
      "Choisissez une matière, puis un quiz ou un TD. Les modules s'ouvrent " +
        "au fur et à mesure de votre progression."
    )
  );
  zoneRevision.appendChild(entete);

  const grille = creer("div", "grille-cartes-matieres");
  catalogue.matieres.forEach(function (matiere, index) {
    grille.appendChild(creerCarteMatiere(matiere, index));
  });
  zoneRevision.appendChild(grille);

  construireFilAriane(filAriane, [{ texte: "Révision" }]);
}

/* --------------------------------------------------------------------------
 * Niveau 2 : choix du type (Quiz ou TD) pour une matière.
 * ------------------------------------------------------------------------ */

function creerBoutonRetour(href, texte) {
  return creerLien(texte, href, "bouton-retour");
}

function creerBlocType(matiere, type, libelle, nombre) {
  const bloc = creer("a", `bloc-type bloc-type--${type}`);
  bloc.href = `#/matiere/${encodeURIComponent(matiere.slug)}/${type}`;

  const pastille = creer(
    "span",
    "bloc-type__pastille",
    type === "quiz" ? "Q" : "TD"
  );
  pastille.setAttribute("aria-hidden", "true");
  bloc.appendChild(pastille);

  bloc.appendChild(creer("h2", "bloc-type__titre", libelle));
  bloc.appendChild(
    creer(
      "p",
      "bloc-type__compteur",
      `${nombre} module${nombre > 1 ? "s" : ""} disponible${nombre > 1 ? "s" : ""}`
    )
  );
  bloc.appendChild(creer("span", "bloc-type__action", "Voir les modules →"));
  return bloc;
}

function rendreMatiere(matiere, index) {
  fermerMenus();
  zoneRevision.replaceChildren();

  zoneRevision.appendChild(
    creerBoutonRetour("#/", "← Toutes les matières")
  );

  const entete = creer("div", "entete-matiere");
  entete.appendChild(
    creerVisuel(matiere, index, "entete-matiere__media", false)
  );

  const infos = creer("div", "entete-matiere__infos");
  infos.appendChild(creer("h1", "entete-matiere__titre", matiere.nom));
  infos.appendChild(
    creer(
      "p",
      "entete-matiere__texte",
      "Choisissez le type d'activité à réviser pour cette matière."
    )
  );
  entete.appendChild(infos);
  zoneRevision.appendChild(entete);

  const grille = creer("div", "choix-types");
  grille.appendChild(
    creerBlocType(matiere, "quiz", "Quiz", matiere.compteurs.quiz)
  );
  grille.appendChild(
    creerBlocType(matiere, "td", "TD", matiere.compteurs.td)
  );
  zoneRevision.appendChild(grille);

  construireFilAriane(filAriane, [
    { texte: "Révision", href: "#/" },
    { texte: matiere.nom },
  ]);
}

/* --------------------------------------------------------------------------
 * Niveau 3 : liste des modules d'une matière, avec l'état renvoyé par l'API.
 * ------------------------------------------------------------------------ */

// Associe un état du serveur à un texte lisible.
function libelleEtat(etatType) {
  if (etatType.motif === "non_connecte") {
    return "Connexion requise";
  }
  if (etatType.motif === "attente") {
    return "Compte en attente";
  }
  if (etatType.motif === "refuse") {
    return "Accès refusé";
  }

  const libelles = {
    reussi: "Réussi",
    disponible: "Disponible",
    verrouille: "Verrouillé",
    reserve: "Réservé aux abonnés",
    a_venir: "Bientôt disponible",
  };
  return libelles[etatType.etat] || "Indisponible";
}

// Associe un état du serveur à une classe de badge déjà stylée dans style.css.
function classeBadgeEtat(etatType) {
  if (etatType.etat === "reussi") {
    return "etat-badge etat-badge--reussi";
  }
  if (etatType.etat === "disponible") {
    return "etat-badge etat-badge--disponible";
  }
  if (etatType.etat === "a_venir") {
    return "etat-badge etat-badge--a-venir";
  }
  if (etatType.etat === "reserve") {
    return "etat-badge etat-badge--reserve";
  }
  return "etat-badge etat-badge--verrouille";
}

function creerBadgeOffert() {
  return creer("span", "offert-badge offert-badge--liste", "Offert");
}

// Détail affiché sous un module non cliquable : on explique toujours pourquoi.
function ajouterExplication(refus, etatType) {
  const ligne = creer("p", "module-carte__detail");

  if (etatType.motif === "offre") {
    ligne.appendChild(
      document.createTextNode("Réservé aux abonnés. ")
    );
    ligne.appendChild(
      creerLien(
        "Voir mon abonnement",
        "espace-etudiant.html#abonnement-contenu",
        "lien-abonnement"
      )
    );
  } else if (etatType.motif === "non_connecte") {
    ligne.appendChild(document.createTextNode("Connectez-vous pour accéder à ce contenu. "));
    ligne.appendChild(
      creerLien("Se connecter", "connexion.html", "lien-abonnement")
    );
  } else if (etatType.motif === "attente") {
    ligne.appendChild(
      document.createTextNode(
        "Votre compte doit être validé avant d'ouvrir les contenus. "
      )
    );
    ligne.appendChild(
      creerLien("Voir l'attente", "en-attente.html", "lien-abonnement")
    );
  } else if (etatType.motif === "refuse") {
    ligne.textContent = "Votre compte ne permet pas d'accéder à ce contenu.";
  } else {
    // Progression ou contenu non publié : la raison vient déjà du serveur.
    ligne.textContent = etatType.raison || "Ce module n'est pas encore ouvert.";
  }

  refus.appendChild(ligne);
}

function creerLigneModule(matiere, type, module) {
  const etatType = module[type];
  const ouvert = Boolean(etatType && etatType.accessible);

  const item = creer("li", "module-item");

  // Un module ouvert est un lien direct vers quiz.html ou td.html : c'est le
  // niveau 4 et l'adresse reste partageable.
  let carte;
  if (ouvert) {
    carte = creer("a", "module-carte module-carte--ouvert");
    const page = type === "quiz" ? "quiz.html" : "td.html";
    carte.href =
      `${page}?matiere=${encodeURIComponent(matiere.slug)}` +
      `&module=${encodeURIComponent(module.slug)}`;
  } else {
    carte = creer("div", "module-carte module-carte--ferme");
  }

  const entete = creer("div", "module-carte__entete");
  entete.appendChild(creer("h3", "module-carte__titre", module.titre));

  const badges = creer("div", "module-carte__badges");
  badges.appendChild(
    creer("span", classeBadgeEtat(etatType), libelleEtat(etatType))
  );
  if (module.offert) {
    badges.appendChild(creerBadgeOffert());
  }
  entete.appendChild(badges);
  carte.appendChild(entete);

  // Un quiz déjà réussi affiche le meilleur score renvoyé par le serveur.
  if (etatType.etat === "reussi" && etatType.meilleurScore !== null) {
    carte.appendChild(
      creer(
        "p",
        "module-carte__detail",
        `Meilleur score : ${etatType.meilleurScore} / 20`
      )
    );
  }

  if (ouvert) {
    carte.appendChild(
      creer(
        "span",
        "module-carte__ouvrir",
        type === "quiz" ? "Ouvrir le quiz →" : "Ouvrir le TD →"
      )
    );
  } else {
    ajouterExplication(carte, etatType);
  }

  item.appendChild(carte);
  return item;
}

function rendreModules(matiere, type, index) {
  fermerMenus();
  zoneRevision.replaceChildren();

  zoneRevision.appendChild(
    creerBoutonRetour(
      `#/matiere/${encodeURIComponent(matiere.slug)}`,
      "← Retour à la matière"
    )
  );

  const libelleType = type === "quiz" ? "Quiz" : "TD";

  const entete = creer("div", "entete-niveau");
  const texteEntete = creer("div", "entete-niveau__texte");
  texteEntete.appendChild(
    creer("h1", "entete-niveau__titre", `${libelleType} — ${matiere.nom}`)
  );
  texteEntete.appendChild(
    creer(
      "p",
      "entete-niveau__compteur",
      `${
        type === "quiz" ? matiere.compteurs.quiz : matiere.compteurs.td
      } module(s) avec ${type === "quiz" ? "un quiz" : "un TD"}`
    )
  );
  entete.appendChild(
    creerVisuel(matiere, index, "entete-niveau__media", false)
  );
  entete.appendChild(texteEntete);
  zoneRevision.appendChild(entete);

  if (matiere.modules.length === 0) {
    zoneRevision.appendChild(
      creer(
        "p",
        "message-erreur",
        "Aucun module n'est encore enregistré pour cette matière."
      )
    );
  } else {
    const liste = creer("ol", "liste-modules");
    matiere.modules.forEach(function (module) {
      liste.appendChild(creerLigneModule(matiere, type, module));
    });
    zoneRevision.appendChild(liste);
  }

  construireFilAriane(filAriane, [
    { texte: "Révision", href: "#/" },
    {
      texte: matiere.nom,
      href: `#/matiere/${encodeURIComponent(matiere.slug)}`,
    },
    { texte: libelleType },
  ]);
}

/* --------------------------------------------------------------------------
 * Lecture de l'adresse et dessin du bon niveau.
 * ------------------------------------------------------------------------ */

function lireRoute() {
  // On enlève le "#" et un éventuel "/" de début, puis on découpe.
  const brut = window.location.hash.replace(/^#\/?/, "");
  const morceaux = brut.split("/").filter(Boolean).map(decoderMorceau);

  if (morceaux[0] !== "matiere" || !morceaux[1]) {
    return { niveau: 1 };
  }

  const matiereSlug = morceaux[1];
  const type = morceaux[2] === "quiz" || morceaux[2] === "td" ? morceaux[2] : null;

  if (!type) {
    return { niveau: 2, matiereSlug };
  }

  // Le 4e morceau (le module) n'est pas dessiné ici : le niveau 4 est la page
  // quiz.html ou td.html. On reste donc au niveau 3 dans revision.html.
  return { niveau: 3, matiereSlug, type };
}

function rendreIntrouvable() {
  fermerMenus();
  zoneRevision.replaceChildren();
  const message = creer("div", "message-erreur");
  message.appendChild(
    document.createTextNode("Cette matière ou ce type d'activité n'existe pas. ")
  );
  message.appendChild(creerLien("Revenir à toutes les matières", "#/"));
  zoneRevision.appendChild(message);
  construireFilAriane(filAriane, [
    { texte: "Révision", href: "#/" },
    { texte: "Page introuvable" },
  ]);
}

function dessiner() {
  // Les menus appartiennent à l'ancien affichage : on les oublie.
  menuActif = null;

  if (!catalogue) {
    return; // Le chargement initial affiche encore son message.
  }

  const route = lireRoute();

  if (route.niveau === 1) {
    rendreAccueil();
    return;
  }

  const index = catalogue.matieres.findIndex(function (matiere) {
    return matiere.slug === route.matiereSlug;
  });

  if (index === -1) {
    rendreIntrouvable();
    return;
  }

  const matiere = catalogue.matieres[index];

  if (route.niveau === 2) {
    rendreMatiere(matiere, index);
    return;
  }

  rendreModules(matiere, route.type, index);
}

/* --------------------------------------------------------------------------
 * Chargement des données et démarrage.
 * ------------------------------------------------------------------------ */

function afficherErreurChargement() {
  zoneRevision.replaceChildren();
  const message = creer("div", "message-erreur");
  message.appendChild(
    document.createTextNode(
      "Impossible de charger les matières pour le moment. Vérifiez votre connexion puis réessayez. "
    )
  );
  const bouton = creer("button", "btn", "Réessayer");
  bouton.type = "button";
  bouton.addEventListener("click", chargerDonnees);
  message.appendChild(bouton);
  zoneRevision.appendChild(message);
}

async function chargerDonnees() {
  zoneRevision.replaceChildren();
  zoneRevision.appendChild(
    creer("p", "chargement-revision", "Chargement des matières…")
  );

  // Les deux requêtes partent ensemble : la page est prête plus vite.
  const [reponseApi, reponseImages] = await Promise.allSettled([
    fetch("/api/revision", { headers: { Accept: "application/json" } }).then(
      function (reponse) {
        if (!reponse.ok) {
          throw new Error("API indisponible");
        }
        return reponse.json();
      }
    ),
    fetch("images-matieres.json", {
      headers: { Accept: "application/json" },
    }).then(function (reponse) {
      return reponse.ok ? reponse.json() : {};
    }),
  ]);

  if (reponseApi.status === "rejected" || !reponseApi.value.matieres) {
    afficherErreurChargement();
    return;
  }

  // Le JSON d'images est facultatif : s'il manque, chaque carte affichera
  // simplement un fond de couleur avec l'initiale de la matière.
  imagesParNom =
    reponseImages.status === "fulfilled" && reponseImages.value
      ? reponseImages.value
      : {};

  catalogue = reponseApi.value;
  dessiner();
}

// Ferme un menu de raccourcis quand on clique ailleurs dans la page.
document.addEventListener("click", function (evenement) {
  if (
    menuActif &&
    evenement.target instanceof Element &&
    !evenement.target.closest(".carte-matiere__menu")
  ) {
    fermerMenus();
  }
});

// Échap ferme le menu et rend le focus au bouton ⋮ : indispensable au clavier.
document.addEventListener("keydown", function (evenement) {
  if (evenement.key === "Escape" && menuActif) {
    const bouton = menuActif.bouton;
    fermerMenus();
    bouton.focus();
  }
});

// Le bouton « Précédent » et un lien partagé passent tous par hashchange.
window.addEventListener("hashchange", dessiner);

// Premier chargement de la page.
chargerDonnees();

