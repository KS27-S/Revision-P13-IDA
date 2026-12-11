/*
 * scripts/associer-images.js
 * Construit public/images-matieres.json à partir du dossier public/image/.
 *
 * Pourquoi un script plutôt que recopier les noms à la main : les fichiers
 * peuvent être renommés (accents, majuscules, tirets...). Ce script applique
 * toujours la même règle, affiche le résultat et signale les images lourdes.
 *
 * Commande : node scripts/associer-images.js
 */

const fs = require("node:fs");
const path = require("node:path");

const RACINE = path.join(__dirname, "..");
const DOSSIER_IMAGES = path.join(RACINE, "public", "image");
const FICHIER_SORTIE = path.join(RACINE, "public", "images-matieres.json");
const FICHIER_CATALOGUE = path.join(RACINE, "donnees", "matieres-modules.json");

// Extensions acceptées pour les photos de matières.
const EXTENSIONS = new Set([".jpg", ".jpeg", ".png", ".webp"]);
const TAILLE_MAX = 300 * 1024; // 300 Ko

/*
 * Normalisation : on enlève les accents, la casse, les espaces, les tirets et
 * l'extension. Ainsi "Développement mobile.jpeg" devient "developpementmobile".
 */
function normaliser(texte) {
  return String(texte)
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");
}

/*
 * Variantes proches acceptées pour chaque matière. On les écrit explicitement
 * (et non par une devinette automatique) pour pouvoir expliquer chaque choix.
 * La clé est le slug de la matière ; les valeurs sont des noms de fichiers
 * normalisés sans extension.
 */
const VARIANTES = {
  algorithmique: ["algotithme", "algorithme"],
  "developpement-mobile": ["developpementmobile"],
  "environnement-mobile": ["environnementmobile"],
  "html-css": ["htmlcss", "htmletcss"],
  "initiation-programmation": ["initiationalaprogrammation"],
  "intro-web": ["introauweb", "introductionauweb"],
  javascript: ["javascript"],
  reseau: ["reseau", "reseaux"],
};

function lireCatalogue() {
  const contenu = fs.readFileSync(FICHIER_CATALOGUE, "utf8");
  return JSON.parse(contenu).matieres;
}

function listerImages() {
  return fs
    .readdirSync(DOSSIER_IMAGES)
    .filter(function (nom) {
      return EXTENSIONS.has(path.extname(nom).toLowerCase());
    })
    .map(function (nom) {
      const chemin = path.join(DOSSIER_IMAGES, nom);
      return {
        fichier: nom,
        radical: normaliser(path.parse(nom).name),
        taille: fs.statSync(chemin).size,
      };
    });
}

function trouverImage(matiere, images) {
  const variantes = new Set(
    [normaliser(matiere.nom)].concat(VARIANTES[matiere.slug] || [])
  );
  const correspondances = images.filter(function (image) {
    return variantes.has(image.radical);
  });
  // On trie pour que le résultat soit toujours le même, quel que soit l'ordre
  // renvoyé par le système de fichiers.
  correspondances.sort(function (a, b) {
    return a.fichier.localeCompare(b.fichier, "fr");
  });
  return correspondances;
}

function principal() {
  const matieres = lireCatalogue();
  const images = listerImages();
  const association = {};
  const rapport = [];

  matieres.forEach(function (matiere) {
    const trouvees = trouverImage(matiere, images);
    if (trouvees.length === 0) {
      rapport.push({ matiere: matiere.nom, image: "aucune", taille: "" });
      return;
    }

    const choisie = trouvees[0];
    association[matiere.nom] = choisie.fichier;
    rapport.push({
      matiere: matiere.nom,
      image: choisie.fichier,
      taille: choisie.taille,
    });

    // Si plusieurs fichiers correspondent, on prévient au lieu de cacher le
    // choix : l'humain pourra corriger le JSON s'il préfère l'autre image.
    if (trouvees.length > 1) {
      console.warn(
        `Attention : plusieurs images pour "${matiere.nom}" : ` +
          trouvees.map((image) => image.fichier).join(", ") +
          `. "${choisie.fichier}" a été retenue.`
      );
    }
  });

  fs.writeFileSync(
    FICHIER_SORTIE,
    JSON.stringify(association, null, 2) + "\n",
    "utf8"
  );

  console.log("Association enregistrée dans public/images-matieres.json\n");
  console.log("Matière | Image trouvée | Taille");
  console.log("--- | --- | ---");
  rapport.forEach(function (ligne) {
    const taille = ligne.taille ? `${Math.round(ligne.taille / 1024)} Ko` : "";
    console.log(`${ligne.matiere} | ${ligne.image} | ${taille}`);
  });

  const lourdes = images.filter(function (image) {
    return image.taille > TAILLE_MAX;
  });
  console.log("\nImages de plus de 300 Ko :");
  if (lourdes.length === 0) {
    console.log("Aucune.");
  } else {
    lourdes.forEach(function (image) {
      console.log(`- ${image.fichier} (${Math.round(image.taille / 1024)} Ko)`);
    });
  }
}

principal();
