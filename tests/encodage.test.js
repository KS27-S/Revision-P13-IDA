/*
 * tests/encodage.test.js
 * Empêche le retour des accents cassés dans les fichiers texte du projet.
 *
 * Pourquoi ce test : un fichier UTF-8 relu comme du Windows-1252 casse les
 * accents et affiche des caractères parasites. Le contrôle lit tous les
 * fichiers texte et échoue dès qu'une séquence de double encodage ou un BOM
 * réapparaît.
 */

const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const RACINE = path.resolve(__dirname, "..");
const EXTENSIONS = new Set([
  ".html",
  ".css",
  ".js",
  ".json",
  ".md",
  ".markdown",
  ".sql",
  ".txt",
  ".yml",
  ".yaml",
  ".xml",
  ".csv",
  ".example",
]);
const NOMS_SPECIAUX = new Set([".editorconfig", ".gitignore", ".env.example"]);

// Les séquences sont écrites avec des échappements Unicode pour que ce fichier
// de test ne se signale pas lui-même pendant le balayage.
const MOTIF_ENCODAGE =
  /[\u00c3\u00c2][\u0080-\u00bf]|\u00c3\u0192|\u00c5[\u2018-\u201d\u0152\u0153\u0160\u0161\u0178\u017d\u017e\u00a1\u00a9]|\u00e2[\u20ac\u2039][\s\S]|\ufeff|\ufffd/g;

function fichiersTexte(dossier, resultat = []) {
  for (const entree of fs.readdirSync(dossier, { withFileTypes: true })) {
    if (entree.name === "node_modules" || entree.name === ".git") {
      continue;
    }
    const chemin = path.join(dossier, entree.name);
    if (entree.isDirectory()) {
      fichiersTexte(chemin, resultat);
      continue;
    }
    if (!EXTENSIONS.has(path.extname(entree.name)) && !NOMS_SPECIAUX.has(entree.name)) {
      continue;
    }
    resultat.push(chemin);
  }
  return resultat;
}

test("les fichiers texte restent en UTF-8 sans BOM et sans accents doubles", () => {
  const defauts = [];

  for (const fichier of fichiersTexte(RACINE)) {
    const octets = fs.readFileSync(fichier);
    const texte = octets.toString("utf8");
    const sequences = texte.match(new RegExp(MOTIF_ENCODAGE.source, "g")) || [];
    const bom =
      octets.length >= 3 &&
      octets[0] === 0xef &&
      octets[1] === 0xbb &&
      octets[2] === 0xbf;

    if (sequences.length > 0 || bom) {
      const details = [];
      if (sequences.length > 0) {
        details.push(`${sequences.length} séquence(s) de double encodage`);
      }
      if (bom) {
        details.push("BOM en tête de fichier");
      }
      defauts.push(`${path.relative(RACINE, fichier)} : ${details.join(", ")}`);
    }
  }

  assert.deepEqual(
    defauts,
    [],
    `Encodage à corriger :\n- ${defauts.join("\n- ")}`
  );
});
