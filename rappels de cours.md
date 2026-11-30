# Rappels de cours – Toutes les matières et tous les modules

<!-- Mise à jour : les 37 fiches de rappel sont désormais classées par matière, puis dans l'ordre des modules du programme. -->
<!-- Correction : deux fiches avaient leur matière inversée — « Réseau informatique et Internet » (Introduction au web) et « Présentation des réseaux : connexion à Internet » (Réseau). -->
<!-- Mise à jour : ajout de la section « Pour s'entraîner » aux 29 fiches qui n'en disposaient pas, afin d'harmoniser leur format avec les 8 fiches initiales (premier module de chaque matière). Aucun titre de module ni contenu de cours n'a été modifié. -->

Brouillons rédigés à partir des supports de cours. Les rappels sont classés par matière puis par module, et séparés par des lignes horizontales.

---

# Matière : Algorithmique

Cette section regroupe les rappels des 4 modules de la matière.

---

# Rappel de cours : Algorithmique – Introduction à l'algorithmique



## Objectifs

- Définir un algorithme et citer ses propriétés
- Distinguer un algorithme d'un programme
- Décrire les quatre phases d'élaboration d'un algorithme
- Déclarer des variables et des constantes avec leur type
- Utiliser l'affectation, Lire, Ecrire et les opérateurs
- Écrire et dérouler à la main un algorithme complet

## 1. La notion d'algorithme

Le mot vient du nom d'un mathématicien arabe du IXe siècle (écrit « El Khawrismi » dans le cours). Des mathématiciens grecs comme Euclide ou Archimède en sont des précurseurs : calcul du PGCD de deux nombres, calcul du nombre π.

Un ordinateur ne peut résoudre un problème que si on lui dit, de façon précise et détaillée, comment faire. Il faut donc décomposer la résolution en un nombre fini d'étapes élémentaires (par exemple additionner ou comparer deux nombres). Ce procédé de résolution s'appelle un **algorithme**.

**Définition.** Un algorithme est une suite de règles, de raisonnements ou d'opérations qui transforment des données d'entrée (input) en données de sortie (output).

**Exemple : Un algorithme du quotidien : trier un jeu de cartes par couleur**

Les algorithmes décrivent aussi des tâches de tous les jours. Ici, on sépare les cartes rouges des autres.

```
1. Prendre la première carte
2. La carte est-elle rouge ?
   Si oui, la poser sur le premier tas
   Sinon, la poser sur le second tas
3. Reste-t-il des cartes ?
   Si oui, prendre la carte suivante et continuer à l'étape 2
   Sinon, fin du tri
```


## 2. Propriétés d'un algorithme

Un algorithme doit être :

| Propriété | Ce que ça veut dire |
|---|---|
| Précis | Il indique l'ordre des étapes, quand arrêter une action, quand en commencer une autre, et comment choisir entre plusieurs possibilités. |
| Déterministe | Avec les mêmes données, une suite d'exécutions produit toujours les mêmes résultats. |
| Fini dans le temps | Il s'arrête au bout d'un temps fini. |

**Exemple : Résoudre A·X + B = 0**

Il faut prévoir tous les cas : si A est non nul, on divise ; si A est nul, il y a deux cas selon B. Un algorithme qui oublierait un de ces cas ne serait pas précis.

```
Lire A, B
Si A est non nul alors
   X ← -B / A
   Ecrire(X)
Sinon
   Si B est nul alors
      Ecrire("tout réel est solution")
   Sinon
      Ecrire("pas de solution")
   Finsi
Finsi
```


## 3. Règles pour concevoir un algorithme

| Règle | Explication |
|---|---|
| Entrée | On définit exactement les données auxquelles l'algorithme s'applique (l'ensemble peut être vide). |
| Sortie | Il produit une ou plusieurs données de sortie, reliées exactement aux données d'entrée. |
| Terminaison | Il se termine après un nombre fini de pas. |
| Clarté | Tous les détails et tous les cas sont prévus ; l'ordre des règles n'est jamais ambigu. |
| Efficacité | Chaque opération est assez simple, et le nombre d'opérations est fini et raisonnable. |

**Exemple : Pourquoi la clarté compte**

Quelqu'un indique un itinéraire à un étranger : « Tourner à droite au magasin, aller jusqu'au prochain croisement, puis prendre la troisième rue à gauche… ». À quel magasin tourner ? L'étranger peut poser la question, pas l'ordinateur. Chaque opération doit donc être définie de façon précise. Cette tâche s'appelle l'affinement progressif (ou conception descendante).


## 4. De l'algorithme au programme

Pour être exécuté par un ordinateur, un algorithme doit être exprimé dans un langage de programmation. Le **programme** est le codage d'un algorithme dans un langage donné.

Écrire le programme n'est qu'une étape du processus : problème réel → analyse → algorithme → codage (traduction) → programme → exécution → résultats.

| Type d'erreur | Signe | Que faire ? |
|---|---|---|
| Syntaxique | Signalée à l'exécution | Correction en général simple : retour au programme. |
| Sémantique | Aucun message, mais les résultats ne sont pas ceux attendus | Plus difficile à trouver : retour à l'analyse (à l'algorithme). |


## 5. Les quatre phases d'élaboration

| Phase | Rôle |
|---|---|
| 1. Analyse du problème | Bien comprendre l'énoncé. Il est inutile et dangereux de passer à la suite sans avoir bien discerné le problème. |
| 2. Solution en langage courant | Quelques lignes en français suffisent pour vérifier qu'on est sur la bonne voie. Elles serviront de support. |
| 3. Solution en pseudo-langage | Plusieurs solutions peuvent exister : on choisit la plus judicieuse et on reste cohérent jusqu'au bout. |
| 4. Tests et vérification | On vérifie que l'algorithme répond à toutes les demandes de l'énoncé. Sinon, retour à la phase 1. |


## 6. Types, variables et constantes

Un objet manipulé par un algorithme a un **type** : l'ensemble des valeurs qu'il peut prendre et les actions autorisées sur lui.

| Type | Valeurs |
|---|---|
| Entier | Un sous-ensemble des entiers relatifs ; chaque élément a un successeur et un prédécesseur. |
| Réel | Un sous-ensemble des réels décimaux signés ; pas de successeur ni de prédécesseur. |
| Caractère | Un caractère de la table ASCII. |
| Chaîne de caractères | Une suite de caractères. |
| Booléen | VRAI ou FAUX. |

Chaque objet est désigné par un **identificateur** : il commence par une lettre et ne contient pas d'espace. On choisit des noms explicites (prix_total plutôt que x) pour faciliter la relecture.

Une **variable** stocke provisoirement une valeur, qui peut changer. Il faut la **déclarer** avant de l'utiliser : lui donner un nom et un type. Une **constante** est un objet dont la valeur ne change jamais pendant l'algorithme.

**Exemple : Déclarations**

On déclare d'abord ses constantes, puis ses variables.

```
Constante
   PI = 3,14
Variable
   x : Entier
   v1, Y : Réel
   c : char
   S : chaine
   Ok : Booléen
```


## 7. Opérateurs et expressions

| Opérateur | Notation | Opérandes | Résultat |
|---|---|---|---|
| Multiplication | * | entier ou réel | entier ou réel |
| Division entière | DIV | entier | entier |
| Division | / | entier ou réel | réel |
| Reste (modulo) | MOD | entier | entier |
| Addition, soustraction | +  - | entier ou réel | entier ou réel |
| Comparaison | <  <=  >  >=  =  <> | tout type | booléen |
| ET, OU logiques | ET  OU | booléen | booléen |

**Exemple : DIV et MOD**

DIV donne le quotient de la division entière et MOD le reste. Avec 17 et 5 : 17 = 5 × 3 + 2.

```
17 DIV 5  →  3
17 MOD 5  →  2
7 / 2     →  3,5
```

Une **expression** est un ensemble de valeurs reliées par des opérateurs, équivalent à une seule valeur typée : 12+5 ou A+2. La multiplication est prioritaire sur l'addition : 2*3+5 vaut 11.


## 8. L'affectation

L'affectation attribue à un objet une valeur, résultat d'une évaluation. Le symbole est **←**. La valeur doit être compatible avec le type de l'objet à gauche.

**Exemple : Exemples d'affectations**

Si nb_kg est un entier et prix_du_kg un réel, le produit est un réel : prix_total doit donc être réel.

```
X ← 1                       X prend la valeur 1
X ← 2*3+5                   X prend la valeur 11
D ← D+1                     D augmente de 1
prix_total ← nb_kg * prix_du_kg
```

> ⚠️ **Attention.** Ne confonds pas « ← » (on donne une valeur) et « = » (on compare deux valeurs). Et l'ancienne valeur de la variable est perdue.

**Exemple : Échanger deux variables**

Avec A = 3 et B = 5, les deux instructions « A ← B puis B ← A » donnent A = 5 et B = 5 : la valeur 3 est perdue. Il faut une variable temporaire.

```
temp ← A
A ← B
B ← temp
```


## 9. Lecture et écriture

Pour dialoguer avec l'utilisateur, on utilise **Lire** (l'utilisateur saisit une valeur au clavier) et **Ecrire** (le programme affiche une valeur à l'écran).

**Exemple : Syntaxes**

Avant un Lire, on écrit un libellé pour dire à l'utilisateur quoi saisir.

```
Lire(nomVariable)
Lire(nomVariable1, nomVariable2)
Ecrire("chaine constante")
Ecrire("Chaine constante", prix_total)

Ecrire("saisir une valeur")
Lire(nomVariable)
```

Un **commentaire** est une suite de caractères placée entre les symboles % et %. Il n'est pas exécuté : il sert à documenter l'algorithme pour un lecteur. Exemple : (% ceci est un commentaire %).


## 10. Structure générale et exemple complet

**Exemple : Structure d'un algorithme**

Le nom, les déclarations (constantes, types, variables, sous-programmes), puis le corps entre Début et Fin.

```
Algorithme NomAlgorithme
   Constante   (% déclaration des constantes %)
   Type        (% création des types %)
   Variable    (% déclaration des variables %)
   (% définition des sous-programmes %)
Début
   Instructions
Fin
```

**Exemple : Exemple complet : la facture**

Cet algorithme demande le prix d'un kilogramme de choux et le nombre de kilogrammes, puis affiche le prix total.

```
ALGORITHME facture
VARIABLE
   prix_total, prix_du_kg : REEL
   nb_kg : ENTIER
DEBUT
   Ecrire("Entrez le prix d'un kilogramme de choux")
   Lire(prix_du_kg)
   Ecrire("Entrez le nombre de kilogrammes de choux : ")
   Lire(nb_kg)
   prix_total ← prix_du_kg * nb_kg
   Ecrire("Le prix total de l'achat est : ", prix_total)
FIN
```

**Exemple : Déroulement à la main**

Si l'utilisateur saisit 250 pour le prix et 3 pour le nombre de kilogrammes :

```
prix_du_kg = 250
nb_kg = 3
prix_total = 250 * 3 = 750
Affichage : Le prix total de l'achat est : 750
```

## À retenir

- Un algorithme est précis, déterministe et fini dans le temps.
- Un programme est le codage d'un algorithme dans un langage de programmation.
- Quatre phases : analyse, langage courant, pseudo-langage, tests (et retour à la phase 1 si besoin).
- Une erreur syntaxique se corrige dans le programme ; une erreur sémantique oblige à revenir à l'analyse.
- Toute variable se déclare avec un nom et un type ; une constante ne change jamais.
- DIV donne le quotient entier, MOD le reste, / donne un réel.
- ← affecte, = compare ; avant un Lire, on écrit un libellé avec Ecrire.

## Pièges fréquents

- A ← B puis B ← A écrase la valeur de A : utiliser une variable temporaire pour échanger.
- Oublier un cas (A nul dans A·X + B = 0) rend l'algorithme imprécis.
- Un nom de variable ne commence pas par un chiffre et ne contient pas d'espace.
- Multiplier un entier par un réel donne un réel : la variable qui reçoit le résultat doit être réelle.
- Un programme sans message d'erreur peut quand même donner des résultats faux (erreur sémantique).

## Pour s'entraîner

Le quiz et le TD de ce module (introduction) travaillent ces notions.

---

# Rappel de cours : Algorithmique – Les structures de contrôle (tests et boucles)



## Objectifs
- Utiliser les structures conditionnelles
- Écrire un choix multiple
- Comprendre les boucles `Pour`, `Tant que` et `Répéter`
- Choisir une structure adaptée à une situation

## 1. À quoi servent les structures de contrôle ?

Les structures de contrôle déterminent l'ordre dans lequel les instructions d'un algorithme sont exécutées. Elles permettent de choisir un traitement selon une condition ou de répéter des instructions.

Une condition est une expression qui renvoie **VRAI** ou **FAUX**. Elle peut être une variable booléenne ou une comparaison.

## 2. Les structures conditionnelles

### a) Structure conditionnelle simple

Elle exécute une ou plusieurs instructions uniquement si la condition est vraie.

```text
Si (condition) Alors
    instruction(s)
Finsi
```

Exemple :

```text
Si (n MOD 2 = 0) Alors
    Ecrire("Le nombre est pair")
Finsi
```

Si le nombre est pair, le message s'affiche. Sinon, aucune instruction supplémentaire n'est exécutée dans cette structure.

### b) Structure alternative

Elle prévoit deux possibilités : un traitement si la condition est vraie, un autre si elle est fausse.

```text
Si (condition) Alors
    instruction(s)
Sinon
    autres instruction(s)
Finsi
```

Exemple :

```text
Si (n MOD 2 = 0) Alors
    Ecrire("Pair")
Sinon
    Ecrire("Impair")
Finsi
```

### c) Choix multiple

Le choix multiple sélectionne un traitement selon la valeur d'une même variable ou expression.

```text
Suivant choix faire
    valeur1 : actions1
    valeur2 : actions2
    Sinon : actions par défaut
FinCas
```

La valeur testée doit être du même type que les valeurs proposées dans les différents cas. `Sinon` permet de prévoir le cas où aucune valeur ne correspond.

## 3. Les structures répétitives : les boucles

Une boucle exécute plusieurs fois une ou plusieurs instructions. Le support présente trois boucles.

### a) La boucle Pour

On utilise `Pour` lorsque le nombre de répétitions est connu à l'avance.

```text
Pour i ← 1 à 5 faire
    Ecrire(i)
Fpour
```

Le compteur commence à 1 et progresse jusqu'à 5. Le pas est généralement égal à 1, mais il peut être négatif pour parcourir les valeurs dans le sens décroissant.

### b) La boucle Tant que

La boucle `Tant que` teste la condition **avant** d'exécuter le corps de la boucle.

```text
Tant que (condition) faire
    instructions
Ftantque
```

Si la condition est fausse dès le départ, les instructions ne sont jamais exécutées.

```text
nbfois ← 0
Tant que nbfois < 10 faire
    Ecrire("Bonjour")
    nbfois ← nbfois + 1
Ftantque
```

La variable `nbfois` évolue à chaque tour. Elle permet à la condition de devenir fausse et à la boucle de s'arrêter.

### c) La boucle Répéter

La boucle `Répéter` exécute d'abord les instructions et teste ensuite la condition de sortie.

```text
Répéter
    instructions
Jusqu'à (condition)
```

Le corps de la boucle est donc exécuté au moins une fois.

```text
Répéter
    Ecrire("Aimez-vous l'algorithmique ? (o/n)")
    Lire(reponse)
Jusqu'à (reponse = "o") OU (reponse = "n")
```

## 4. Comparaison des trois boucles

| Boucle | Quand l'utiliser ? | Moment du test |
|---|---|---|
| Pour | Le nombre de répétitions est connu | Le compteur détermine les tours |
| Tant que | On répète tant qu'une condition reste vraie | Avant chaque tour |
| Répéter | On veut exécuter au moins une fois | Après les instructions |

## À retenir
- Une condition renvoie VRAI ou FAUX.
- `Si...Alors` exécute un traitement lorsque la condition est vraie.
- `Si...Alors...Sinon` prévoit les deux possibilités.
- Le choix multiple sélectionne un traitement selon une valeur.
- `Pour` convient lorsque le nombre de tours est connu.
- `Tant que` teste avant l'exécution : le corps peut ne jamais être exécuté.
- `Répéter` teste après l'exécution : le corps est exécuté au moins une fois.

## Pièges fréquents
- Oublier de modifier une variable qui intervient dans la condition d'une boucle `Tant que`.
- Confondre la condition de continuation de `Tant que` et la condition de sortie de `Répéter`.
- Oublier de prévoir un cas par défaut dans un choix multiple.

## Pour s'entraîner

Le quiz et le TD de ce module travaillent ces notions.

---

# Rappel de cours : Algorithmique – Les sous-programmes (fonctions et procédures)



## Objectifs
- Comprendre l'intérêt de découper un algorithme en sous-programmes
- Distinguer une procédure d'une fonction
- Comprendre les paramètres formels et effectifs
- Reconnaître les modes de passage des paramètres

## 1. Pourquoi utiliser des sous-programmes ?

Lorsqu'une même suite d'instructions doit être exécutée à plusieurs endroits, il est inutile de la recopier. On peut lui donner un nom et l'appeler lorsque cela est nécessaire : c'est un **sous-programme**.

Un sous-programme est un ensemble d'instructions identifié par un nom, réutilisable dans le programme principal ou dans un autre sous-programme.

La décomposition d'un programme en sous-programmes est appelée **modularité**. Elle permet d'obtenir un code plus court et plus lisible, de limiter les répétitions, de faciliter les tests, la maintenance et la réutilisation de modules.

## 2. Les paramètres

Un sous-programme peut recevoir des informations pour effectuer son traitement.

- **Paramètre formel :** variable déclarée dans la définition du sous-programme. Elle représente l'information attendue.
- **Paramètre effectif :** valeur, variable ou constante fournie au moment de l'appel. On l'appelle aussi argument.

Les paramètres sont associés dans le même ordre et doivent être de types compatibles.

```text
PROCEDURE AfficherNom(nom : chaîne)
    Ecrire(nom)
FIN PROCEDURE

AfficherNom("Aïcha")
```

Ici, `nom` est le paramètre formel et `"Aïcha"` le paramètre effectif.

Le support distingue trois modes de passage : **en entrée** (l'information est reçue pour être utilisée), **en sortie** (le sous-programme fournit une information) et **en entrée/sortie** (l'information est reçue puis peut être modifiée).

## 3. Les fonctions

Une **fonction** est un sous-programme qui peut recevoir des paramètres et retourne un seul résultat. Ce résultat possède un type, indiqué dans la définition de la fonction. La valeur de retour est spécifiée par l'instruction `Retourner`.

```text
FONCTION Carre(n : Entier) : Entier
    Retourner n * n
FIN FONCTION

resultat ← Carre(4)
```

La fonction retourne 16, qui est placé dans `resultat`. Le résultat d'une fonction peut être utilisé dans une expression ou affecté à une variable.

## 4. Les procédures

Une **procédure** est un sous-programme qui exécute un traitement, mais ne retourne pas directement de valeur.

```text
PROCEDURE DireBonjour(nom : chaîne)
    Ecrire("Bonjour ", nom)
FIN PROCEDURE

DireBonjour("Aïcha")
```

La procédure réalise une action : elle affiche un message. Contrairement à une fonction, elle n'a pas de valeur de retour à affecter à une variable.

| Fonction | Procédure |
|---|---|
| Retourne une valeur | Exécute un traitement sans retourner directement de valeur |
| Possède un type de retour | Ne possède pas de type de retour |
| Son résultat peut être utilisé dans une expression | Elle est appelée comme une instruction |

## À retenir
- Un sous-programme est un bloc d'instructions réutilisable, identifié par un nom.
- La modularité rend le programme plus lisible, réutilisable et facile à maintenir.
- Le paramètre formel est déclaré dans le sous-programme ; le paramètre effectif est fourni lors de l'appel.
- Les passages de paramètres peuvent être en entrée, en sortie ou en entrée/sortie.
- Une fonction retourne une valeur avec `Retourner`.
- Une procédure effectue un traitement sans retourner directement de valeur.

## Pièges fréquents
- Confondre le paramètre formel et l'argument transmis lors de l'appel.
- Croire qu'une procédure et une fonction sont identiques.
- Oublier que les paramètres sont associés selon leur ordre.
- Penser qu'une fonction retourne plusieurs résultats : le support la définit comme retournant un seul résultat.

## Pour s'entraîner

Le quiz et le TD de ce module travaillent ces notions.

---

# Rappel de cours : Algorithmique – Les tableaux, les chaînes de caractères et les structures



## Objectifs
- Définir et déclarer un tableau
- Remplir et parcourir un tableau
- Calculer la somme et le minimum de ses éléments
- Rechercher une valeur dans un tableau
- Comprendre les tableaux à deux dimensions et les structures

## 1. La notion de tableau

Un **tableau** est une collection ordonnée d'éléments de même type. Chaque élément est repéré par sa position, appelée **indice**. Le tableau évite de déclarer une variable différente pour chaque valeur.

## 2. Déclaration d'un tableau

Pour déclarer un tableau, il faut préciser son nom, son indice minimal, son indice maximal et le type de ses éléments.

```text
Variable
    t : tableau[1..10] de Réels
```

Ici, `t` contient dix cases numérotées de 1 à 10. On accède à une case avec son indice : `t[i]`. Les éléments sont stockés de manière linéaire dans des zones de mémoire contiguës.

## 3. Remplir et afficher un tableau

Le remplissage peut se faire par affectation ou par saisie.

```text
Pour i ← 1 à 10 faire
    Ecrire("Saisir un élément :")
    Lire(t[i])
Fpour
```

Pour afficher tous les éléments, on parcourt le tableau :

```text
Pour i ← 1 à 10 faire
    Ecrire(t[i])
Fpour
```

## 4. Effectuer des traitements

### Calculer la somme

```text
S ← 0
Pour i ← 1 à n faire
    S ← S + t[i]
Fpour
Ecrire("Somme : ", S)
```

On initialise la somme à zéro, puis on ajoute chaque élément.

### Rechercher le minimum

```text
min ← t[1]
Pour i ← 1 à n faire
    Si t[i] < min Alors
        min ← t[i]
    Finsi
Fpour
```

On prend d'abord le premier élément comme minimum, puis on le remplace lorsqu'on trouve une valeur plus petite.

### Tester l'appartenance

On veut savoir si une valeur `x` existe dans le tableau. On utilise une variable booléenne `appartient`, initialisée à FAUX. Elle passe à VRAI lorsqu'une case contient `x`.

On peut arrêter la recherche dès que la valeur est trouvée avec une boucle `Tant que` ou `Répéter`. Si la recherche se termine avec `i > n`, la valeur n'a pas été trouvée ; sinon, `i` indique sa position.

## 5. Les chaînes de caractères

Une chaîne de caractères est une suite de caractères. Exemples : `"Bonjour"`, `"A"` ou `"2017"`. Une chaîne peut aussi être considérée comme un tableau de caractères.

Le support présente ces opérations :

| Fonction ou opérateur | Rôle |
|---|---|
| `+` | Concaténer deux chaînes |
| `=`, `<>`, `<`, `>` | Comparer des chaînes |
| `longueur(s)` | Retourner le nombre de caractères |
| `copier(s, p, l)` | Extraire `l` caractères à partir de la position `p` |
| `concat(s1, s2)` | Assembler deux chaînes |
| `pos(ssch, ch)` | Retourner la position de la première occurrence ; 0 si elle est absente |

## 6. Les tableaux à deux dimensions

Un tableau à deux dimensions utilise deux indices : un pour la ligne et un pour la colonne.

```text
Cases : tableau[L, C] d'Entiers
```

La case située à la ligne `i` et à la colonne `j` se note `Cases[i,j]`. Le support rappelle qu'un tableau à deux dimensions peut être représenté par un tableau à une dimension contenant le même nombre total d'éléments.

## 7. Les structures ou enregistrements

Un tableau regroupe des éléments de même type. Une **structure**, appelée aussi **enregistrement**, permet de regrouper plusieurs champs de types différents.

```text
Structure Point
    abs : Réel
    ord : Réel
Fin Structure
```

Une variable de type `Point` contient deux champs : `abs` et `ord`. On accède à un champ avec la notation `nomVariable.nomChamp`, par exemple `P.abs`. Les noms des champs doivent être distincts dans une même structure.

## À retenir
- Un tableau contient plusieurs éléments de même type, accessibles par un indice.
- Il faut déclarer les bornes et le type des éléments.
- On utilise souvent une boucle `Pour` pour remplir, afficher ou traiter un tableau.
- La somme commence à zéro ; le minimum commence généralement par le premier élément.
- Une recherche peut s'arrêter dès que l'élément est trouvé.
- Un tableau à deux dimensions utilise deux indices : ligne et colonne.
- Une structure regroupe des champs qui peuvent être de types différents.

## Pièges fréquents
- Accéder à une case avec un indice situé hors des bornes déclarées.
- Oublier d'initialiser la somme à zéro.
- Initialiser le minimum à zéro au lieu de prendre le premier élément.
- Confondre tableau et structure : le tableau regroupe des éléments de même type, la structure peut regrouper des types différents.

## Pour s'entraîner

Le quiz et le TD de ce module travaillent ces notions.

---

# Matière : Développement mobile

Cette section regroupe les rappels des 4 modules de la matière.

---

# Rappel de cours : Développement mobile – Introduction au génie logiciel mobile



## Objectifs

- Situer le marché des smartphones et leurs systèmes d'exploitation
- Citer les contraintes matérielles et ergonomiques du développement mobile
- Définir l'expérience utilisateur (UX)
- Comparer les modes de monétisation d'une application
- Distinguer applications natives, web et hybrides
- Citer les tendances mobiles identifiées par Gartner

## 1. État de l'art des applications mobiles

Le cours (chiffres de fin 2014) donne l'ordre de grandeur du marché mobile :

| Indicateur | Valeur |
|---|---|
| Terminaux mobiles vendus fin 2014 | 6,9 milliards |
| Couverture de la population mondiale | environ 95 % |
| Utilisateurs de smartphones | 1,76 milliard (+23 % par rapport à 2013) |
| Données transférées | 395 millions de Go (+48 % par rapport à 2013) |
| Cartes SIM vendues en Tunisie | plus de 12,63 millions (taux de pénétration de 115 %) |
| Abonnés tunisiens ayant un smartphone | 12 % |

**D'où vient le smartphone ?** Le téléphone portable apparaît en 1983 (Motorola). Les assistants numériques personnels (PDA) apparaissent en 1990 : agenda, carnet d'adresses, bloc-notes et synchronisation des données avec un PC. Un **smartphone = téléphone portable + PDA** : c'est un mini-ordinateur portable sur lequel on télécharge des applications. Selon le cours, le premier est lancé en 2001 par Sagem, et l'essor date de 2005 avec la sortie de l'iPhone et le rachat d'Android par Google.

| Génération | Systèmes d'exploitation |
|---|---|
| Ancienne génération | Symbian (Nokia), Blackberry OS (RIM), Windows Mobile (Microsoft), Bada (Samsung) |
| OS tactiles | iOS (Apple), Android (Google), Windows Phone 7 (Microsoft) |

Le graphique du cours sur les parts de marché entre 2009 et 2016 montre un basculement net : Symbian pèse environ 47 % en 2009 et disparaît presque en 2016, alors qu'Android atteint environ 84,8 % en 2016 (iOS environ 14,4 %).


## 2. Contraintes matérielles et ergonomiques

Développer pour un mobile oblige à tenir compte des limites de l'appareil cible.

| Contrainte | Ce qu'il faut faire |
|---|---|
| Mémoire limitée, processeur lent | Éviter les traitements complexes et gourmands en mémoire, et bien cibler le public. Même si les hauts de gamme atteignent 3 Go de RAM, la plupart des smartphones ont un temps de chargement long. |
| Stockage limité | Certains modèles d'entrée de gamme n'ont que 4 Go (la majorité 16 Go) : s'orienter vers le stockage sur le cloud. |
| Autonomie | Éviter les applications gourmandes en énergie (la caméra vidéo pour la réalité augmentée, par exemple). |
| Écran réduit et variable | Exploiter l'espace de façon optimale avec le responsive design ; choisir des IHM qui facilitent la navigation (header fixe, icônes à la place des mots). |
| Clavier tactile | Minimiser les champs de texte, favoriser les champs préremplis, l'auto-complétion et la correction d'orthographe. |
| Clics invalides (« fat finger ») | Soigner la taille et la proximité des éléments cliquables ; prévoir un bouton « Annuler » un peu partout. |
| Pas d'effet de survol (hover) | Prévoir plus de liens et de boutons ; utiliser les conventions mobiles comme le balayage (swipe) ou la secousse (shake). |


## 3. L'expérience utilisateur (UX)

L'**expérience utilisateur** est le comportement, l'attitude et les émotions d'un utilisateur quand il manipule un produit, un système ou un service. Elle inclut les aspects pratiques, expérimentaux et affectifs de l'interaction homme-machine, et concerne l'utilité, la facilité d'utilisation et l'efficacité du produit.

C'est une notion **subjective** (elle dépend de la personne) et **dynamique** (elle évolue avec le changement des circonstances d'usage, des habitudes et des systèmes). Le cours invite à réfléchir aux situations d'usage du smartphone : partout, du lit au transport en commun, ce qui impose des interfaces simples.


## 4. Monétisation d'une application

Vendre l'application sur un store (App Store, Google Play) n'est pas la seule manière d'en tirer des revenus.

| Mode | À retenir |
|---|---|
| Application payante | Moyen classique. Les applications peu chères (moins d'un euro) ont un grand succès ; le prix varie selon l'OS (répercussion du coût de portage). Certains utilisateurs, surtout sur Android, sont réticents à payer. |
| Version d'essai | Version limitée qui donne une idée de la qualité ; bien adaptée aux jeux, mais pose un problème de maintenabilité pour les développeurs. |
| Publicité | Bandeau ou interstitiel ; rémunération en général au clic, donc revenu difficile à estimer ; peut altérer l'UX (lenteur, appui par erreur) et doit être bien ciblée. |
| Sponsoring | Inciter l'utilisateur à effectuer une action en échange d'un bien virtuel ; bien adapté aux jeux, car le public est bien ciblé. |
| Freemium | Proposer du contenu virtuel contre de l'argent : in-app purchase chez Apple, in-app billing chez Google. Possible dans une application payante ou gratuite. |

Pour réussir un freemium : l'application doit donner envie d'y revenir, le contenu virtuel doit valoir son prix, l'achat doit être simple et rapide (le moins de clics possible), et l'expérience gratuite doit rester limitée sans frustrer l'utilisateur.


## 5. Technologies mobiles : natif, web, hybride

| Catégorie | Principe | Avantages | Inconvénients |
|---|---|---|---|
| Native | Écrite dans le langage d'une plateforme (Objective C pour iOS, Java pour Android) | Performance, fiabilité, accès aux fonctions du téléphone (caméra, contacts), utilisable hors connexion, interface cohérente avec l'appareil | Développement coûteux ; code ni réutilisable ni portable entre plateformes |
| Web | Site adapté au mobile, accessible par le navigateur, sans installation (HTML, JavaScript, CSS) | Création rapide, coût bas, vraiment multiplateforme, modification à un seul endroit | Pas d'accès aux fonctions du téléphone, UX purement web, pas distribuée par les stores donc peu visible |
| Hybride | Développée en HTML, JavaScript, CSS puis enveloppée dans une application native, installable | Sans navigateur, développement raisonnable, accès aux fonctions du téléphone, publiable sur les stores | Accès un peu limité ; rendu pas toujours identique selon les navigateurs |


## 6. Tendances mobiles (étude Gartner citée par le cours)

Selon le cours, Internet mobile est devenu le moyen de communication privilégié entre les entreprises et leurs clients et collaborateurs. Dix tendances sont citées :

| N° | Tendance | Idée |
|---|---|---|
| 1 | Outils de développement multiplateformes | 3 OS (Android, iOS, Windows Phone) et 3 architectures (natif, hybride, web) : il faut maîtriser plusieurs outils |
| 2 | Langage HTML5 | Gagnera en importance pour les applications multiplateformes |
| 3 | Expérience utilisateur | Les mobinautes sont vite distraits : toujours maintenir leur attention |
| 4 | Géolocalisation | Contenu contextualisé, par exemple des promotions pour les mobinautes proches |
| 5 | Smartphones | Ils deviennent le centre (hub) du réseau personnel et dialoguent avec tous les gadgets |
| 6 | Nouvelles normes Wi-Fi | Performances multipliées par 3 ou 4 |
| 7 | Gestion des mobiles d'entreprise | Terminaux, applications, synchronisation, partage de fichiers |
| 8 | Internet of Things | En 2020, on vivra autour d'objets connectés |
| 9 | LTE et LTE-Advanced | Débits jusqu'à 1 Gbit/s : la 4G progresse vers le très haut débit |
| 10 | Outils de monitoring | Suivi des performances et du comportement des internautes |

> ⚠️ **Attention.** Ce cours date de 2018 et ses chiffres de 2014 à 2016 ne sont plus actuels : retiens surtout les idées (contraintes, UX, modes de monétisation, natif / web / hybride).

## À retenir

- Smartphone = téléphone portable + PDA ; Android et iOS dominent largement en 2016.
- Contraintes mobiles : mémoire, processeur, stockage, autonomie, écran réduit, clavier tactile, fat finger, pas de survol.
- L'UX est subjective (dépend de la personne) et dynamique (évolue dans le temps).
- Monétisation : payante, essai, publicité (au clic), sponsoring, freemium (in-app purchase chez Apple, in-app billing chez Google).
- Native = performante mais coûteuse ; web = rapide et peu coûteuse mais sans accès aux fonctions du téléphone ; hybride = web enveloppé dans une application native.
- Le responsive design adapte l'interface aux tailles d'écran variables.

## Pièges fréquents

- Ne pas confondre les 1,76 milliard d'utilisateurs de smartphones avec les 6,9 milliards de terminaux mobiles vendus.
- Le freemium s'appelle in-app purchase chez Apple mais in-app billing chez Google.
- L'absence de survol sur un écran tactile impose plus de liens et de boutons, pas moins.
- Une application web n'est pas distribuée par les stores : elle est peu visible.
- Une application hybride n'est pas une application native pure : son accès aux fonctions du téléphone reste un peu limité.

## Pour s'entraîner

Le quiz et le TD de ce module travaillent ces notions.

---

# Rappel de cours : Développement mobile – Prise en main d'Android Studio


## Objectifs
- Comprendre le rôle d'Android Studio
- Identifier les éléments nécessaires à son installation
- Créer un premier projet Android
- Comprendre l'organisation d'un projet
- Utiliser un émulateur Android

## 1. Android Studio, un environnement de développement

Android Studio est l'environnement de développement intégré (EDI ou IDE) présenté dans le cours pour créer des applications Android. Un IDE rassemble plusieurs outils : éditeur de code, organisation du projet, compilation, débogage et exécution.

Le support décrit une installation reposant notamment sur le JDK (Java Development Kit), Android Studio, le SDK Android (Software Development Kit), les plateformes et outils complémentaires ainsi qu'une image système pour l'émulateur.

## 2. Configuration de l'environnement

Après l'installation, il faut vérifier les composants du SDK. Dans Android Studio, le support indique de passer par **Configure > SDK Manager** afin de consulter les versions installées et les mises à jour disponibles.

Il faut notamment disposer des Android SDK Build Tools, Android SDK Tools et Android SDK Platform Tools, ainsi que des composants complémentaires cités dans le support. Une image système doit être installée pour lancer un appareil virtuel.

Le **SDK** fournit les bibliothèques et outils nécessaires au développement pour une plateforme Android donnée. L'**API** désigne l'interface qui permet au code d'utiliser les fonctionnalités mises à disposition par la plateforme.

## 3. Créer un premier projet Android

La création d'un projet commence par le choix de l'option de nouveau projet, puis par le renseignement des informations demandées.

| Élément | Rôle |
|---|---|
| Application name | Nom visible de l'application |
| Company domain | Domaine utilisé dans la construction du nom du package |
| Package name | Identifiant de l'application ; il doit être unique |

On choisit ensuite le type d'activité, par exemple **Empty Activity**, puis on termine la création du projet.

Une **activité** correspond à un écran de l'application. Elle est associée à un layout qui détermine la disposition des composants sur l'écran. Le support évoque également les fragments, qui permettent de diviser une activité en portions réutilisables.

## 4. Comprendre l'arborescence du projet

Android Studio crée automatiquement une organisation de dossiers et de fichiers.

| Dossier ou fichier | Rôle |
|---|---|
| `manifests/AndroidManifest.xml` | Fichier obligatoire qui permet au système de reconnaître l'application et de déclarer ses composants |
| `java/` | Contient les classes et le code qui définissent le comportement |
| `res/layout/` | Contient les fichiers XML qui définissent la disposition des composants |
| `res/drawable/` | Contient les images, formes et autres éléments graphiques |
| `res/mipmap/` | Contient les icônes adaptées à différentes résolutions |
| `res/values/` | Contient chaînes, dimensions, couleurs et styles |
| `res/menu/` | Contient les fichiers XML des menus |
| Fichiers Gradle | Décrivent les règles de compilation, la configuration et les dépendances |

Le fichier `MainActivity.java` contient le code de la classe principale dans l'organisation Java présentée par le support. Les fichiers XML de layout définissent l'apparence et la disposition des éléments de l'interface.

Les ressources graphiques peuvent être fournies dans plusieurs dossiers de densité (`ldpi`, `mdpi`, `hdpi`, `xhdpi`, `xxhdpi`) afin de s'adapter aux résolutions d'écran.

## 5. Gradle et l'émulateur

**Gradle** est le système utilisé par Android Studio pour compiler et générer l'application. Ses scripts contiennent les règles de compilation et les paramètres du projet : version du SDK, version minimale du SDK, identifiant de l'application et dépendances.

Un **émulateur** reproduit virtuellement le comportement d'un appareil réel. Un **AVD (Android Virtual Device)** est un appareil Android virtuel configuré pour cet émulateur. Il permet de tester une application sans devoir l'installer à chaque fois sur un téléphone physique.

## À retenir
- Android Studio est l'IDE utilisé pour développer des applications Android dans le support.
- Le JDK, Android Studio et le SDK Android font partie de l'environnement décrit.
- Le nom de l'application, le domaine de l'entreprise et le nom du package sont distincts.
- Une activité représente un écran ; son layout définit la disposition de ses composants.
- Le manifeste déclare les éléments importants de l'application.
- `java/` contient le code, `res/` contient les ressources.
- Gradle gère la compilation et la génération.
- Un AVD permet de tester l'application sur un appareil virtuel.

## Pièges fréquents
- Confondre le nom affiché de l'application avec le nom du package.
- Croire que le fichier manifeste est facultatif.
- Confondre le code Java et les fichiers XML de mise en page.
- Confondre un émulateur avec un téléphone physique.

## Pour s'entraîner

Le quiz et le TD de ce module travaillent ces notions.

---

# Rappel de cours : Développement mobile – Notions essentielles d'une application Android


## Objectifs
- Identifier les principaux composants d'une application Android
- Comprendre le rôle d'une activité et d'un service
- Comprendre les fournisseurs de contenu et les gadgets
- Connaître les intents et les récepteurs
- Décrire le cycle de vie d'une activité
- Comprendre les vues et les layouts

## 1. Les composants d'une application Android

Une application Android est construite à partir de composants qui remplissent des rôles différents.

### L'activité (Activity)

Une activité représente un écran de l'application. Elle correspond à la partie présentation et s'appuie sur des vues pour afficher une interface graphique et répondre aux actions de l'utilisateur.

Le support décrit trois éléments nécessaires à l'implantation d'une activité : créer une classe qui étend `android.app.Activity`, déclarer l'activité dans le manifeste et créer le fichier de layout associé.

### Le service (Service)

Un service est un composant qui fonctionne en arrière-plan, sans interface visible directement par l'utilisateur. Il peut notamment servir à mettre à jour des sources de données, actualiser des activités visibles ou déclencher des notifications. Un service doit être déclaré dans le manifeste.

### Le fournisseur de contenu (Content Provider)

Un fournisseur de contenu permet de gérer et de partager des informations. Il peut donner accès à des données à l'intérieur d'une application ou entre plusieurs applications. La classe associée est `android.content.ContentProvider`.

### Le gadget (Widget)

Un gadget est un composant graphique qui peut être installé sur le bureau Android. Le support donne comme exemples un calendrier affichant des informations ou un lecteur audio permettant de contrôler la lecture.

| Composant | Classe ou paquetage indiqué |
|---|---|
| Activité | `android.app.Activity` |
| Service | `android.app.Service` |
| Fournisseur de contenu | `android.content.ContentProvider` |
| Gadget | `android.appwidget.*` |

## 2. Les intents et les récepteurs

Un **Intent** est un objet qui permet de demander la réalisation d'une action en diffusant un message dans le système Android. Il sert notamment à faire communiquer des composants ou à demander un service ou des données. Il peut viser précisément une activité ou un service.

Un **Broadcast Receiver** (récepteur de diffusion) permet à une application d'écouter certains messages diffusés par le système ou par d'autres composants et d'y répondre.

Une **notification** informe l'utilisateur sans interrompre nécessairement l'action qu'il est en train d'effectuer.

| Élément | Classe indiquée |
|---|---|
| Intent | `android.content.Intent` |
| Récepteur d'Intents | `android.content.BroadcastReceiver` |
| Notification | `android.app.Notification` |

## 3. Le cycle de vie d'une activité

Android gère une activité en appelant des méthodes de rappel (*callbacks*) selon les étapes de son cycle de vie.

| Méthode | Rôle |
|---|---|
| `onCreate()` | Appelée lorsque l'activité est créée pour la première fois |
| `onStart()` | Appelée lorsque l'activité commence à devenir visible |
| `onResume()` | Appelée lorsque l'activité est visible et que l'utilisateur peut interagir |
| `onPause()` | Appelée lorsque l'activité perd le premier plan |
| `onStop()` | Appelée lorsque l'activité n'est plus visible |
| `onRestart()` | Appelée lorsque l'activité arrêtée est sur le point de redevenir visible |
| `onDestroy()` | Appelée lorsque l'activité est détruite |

Il n'est pas obligatoire d'implémenter toutes ces méthodes : on utilise celles qui sont nécessaires au comportement souhaité.

## 4. Les interfaces : vues et layouts

Une interface Android est constituée de composants graphiques : textes, boutons, images, cases à cocher et groupes d'autres composants.

Une **View** est le composant graphique élémentaire. Une **ViewGroup** est un conteneur qui permet de regrouper plusieurs vues dans une structure hiérarchique.

Un **layout** est une mise en page qui organise les vues à l'écran. Il est possible d'imbriquer plusieurs layouts.

| Layout | Fonctionnement |
|---|---|
| `LinearLayout` | Aligne les éléments horizontalement ou verticalement |
| `RelativeLayout` | Positionne les éléments les uns par rapport aux autres |
| `FrameLayout` | Place les éléments dans une même zone ; ils peuvent se superposer |
| `TableLayout` | Organise les vues en lignes et en colonnes |

## À retenir
- Une activité représente un écran ; un service fonctionne en arrière-plan.
- Un fournisseur de contenu gère et partage des données.
- Un gadget est un composant graphique installé sur le bureau Android.
- Un Intent demande une action ou permet la communication entre composants.
- Un récepteur écoute les messages diffusés ; une notification informe l'utilisateur.
- Le cycle de vie d'une activité est géré par des callbacks.
- `View` représente un composant graphique et `ViewGroup` un conteneur.
- Les layouts organisent les vues à l'écran.

## Pièges fréquents
- Confondre une activité et un service.
- Oublier la déclaration d'un composant dans le manifeste.
- Confondre un Intent et un Broadcast Receiver.
- Penser que `onCreate()` est l'unique étape du cycle de vie.
- Confondre une vue et un layout.

## Pour s'entraîner

Le quiz et le TD de ce module travaillent ces notions.

---

# Rappel de cours : Développement mobile – Les applications hybrides et Ionic



## Objectifs
- Comprendre pourquoi le développement multiplateforme est recherché
- Expliquer le principe d'une application hybride
- Distinguer l'approche hybride de la compilation directe
- Identifier les principaux acteurs présentés
- Comprendre le rôle d'Ionic, d'AngularJS et d'Apache Cordova

## 1. Pourquoi développer pour plusieurs plateformes ?

Les systèmes mobiles sont nombreux, même si Android et iOS représentent une grande partie du marché présenté dans le cours. Développer une application native séparément pour chaque système peut obliger à multiplier les équipes, les outils, le code et la maintenance.

Le développement multiplateforme cherche à réduire ces répétitions en partant d'un projet commun.

## 2. Le principe d'une application hybride

Une application hybride est développée à l'aide de technologies web, notamment HTML5, CSS et JavaScript, puis intégrée dans un conteneur d'application native.

Le développeur utilise ainsi un projet de départ commun pour produire une application destinée à plusieurs plateformes. Dans le support, le terme « hybride » est aussi employé de façon générale pour désigner des solutions multiplateformes, même si elles ne reposent pas toutes sur la même technique.

## 3. Les différentes approches

**Approche hybride avec WebView :** cette approche, utilisée notamment par Apache Cordova et PhoneGap, s'appuie sur une WebView. Ce composant interprète du contenu web à la manière d'un navigateur. L'application native contient cette WebView, qui affiche l'interface développée en HTML, CSS et JavaScript. Des interfaces permettent au code web d'accéder à certaines fonctionnalités de l'appareil.

**Approche par compilation directe :** contrairement à l'approche WebView, elle utilise un compilateur spécialisé pour produire du code natif adapté à la plateforme. Le support cite Xamarin comme exemple. Cette approche peut offrir de meilleures performances, mais peut nécessiter un environnement d'exécution (*runtime*).

## 4. Les acteurs présentés

| Solution | Principe présenté |
|---|---|
| Apache Cordova / PhoneGap | Transforme un projet web HTML, CSS et JavaScript en application native contenant une WebView |
| Appcelerator Titanium Mobile | Permet de créer des applications multiplateformes à partir de JavaScript |
| Xamarin | Permet le développement multiplateforme avec C# et différentes formes d'accès aux API natives |
| Ionic | Framework de développement hybride en HTML, CSS et JavaScript, présenté avec AngularJS et Cordova |

PhoneGap a été développé initialement par Nitobi. Après le rachat de l'entreprise par Adobe, le projet a été confié à la Fondation Apache et renommé Apache Cordova. Le support distingue Apache Cordova du service PhoneGap proposé par Adobe.

## 5. Ionic : comment les éléments travaillent ensemble ?

Dans l'architecture décrite par le support :
- **AngularJS** sert à construire la partie applicative web ;
- **Ionic** fournit le framework et les composants utiles à l'interface mobile ;
- **Apache Cordova** permet d'encapsuler le projet web dans une application native et de communiquer avec certaines fonctionnalités de l'appareil.

On retient donc l'idée suivante : Ionic construit l'application web, tandis que Cordova sert de pont vers l'environnement natif.

## 6. Installation et création d'un projet Ionic

Le support indique que l'environnement présenté s'appuie sur Node.js. Il décrit l'installation de Node.js, puis d'Apache Cordova et des outils nécessaires à la plateforme ciblée, avant l'installation d'Ionic et la création du projet.

Les commandes et versions peuvent dépendre de la version des outils utilisée. Le principe important est la dépendance de l'environnement Ionic présenté à Node.js et aux outils de la plateforme mobile.

## À retenir
- Le multiplateforme vise à éviter de développer et maintenir une application séparée pour chaque système.
- Une application hybride associe des technologies web et un conteneur natif.
- WebView affiche et interprète le contenu web à l'intérieur de l'application.
- La compilation directe produit du code natif à partir d'un langage de départ commun.
- Cordova/PhoneGap, Appcelerator, Xamarin et Ionic sont des solutions citées dans le support.
- Ionic s'appuie sur les technologies web ; Cordova assure l'encapsulation et l'accès à certaines fonctions natives dans l'architecture étudiée.

## Pièges fréquents
- Croire qu'une application hybride est simplement un site web ouvert dans un navigateur ordinaire.
- Confondre WebView et compilation directe.
- Confondre Ionic et Cordova : leurs rôles sont complémentaires.
- Penser que toutes les solutions multiplateformes utilisent obligatoirement HTML, CSS et JavaScript.

## Pour s'entraîner

Le quiz et le TD de ce module travaillent ces notions.

---

# Matière : Environnement mobile

Cette section regroupe les rappels des 4 modules de la matière.

---

# Rappel de cours : Environnement mobile – Introduction aux technologies mobiles



## Objectifs

- Définir un environnement mobile
- Distinguer les App Stores les plus utilisés
- Dresser le panorama de l'écosystème mobile en 2016
- Expliquer les enjeux financiers de l'environnement mobile

## 1. Qu'est-ce qu'un environnement mobile ?

Un **environnement mobile** est l'ensemble des éléments qui entourent le mobile et qui contribuent à maintenir son écosystème. Un téléphone ne vit pas seul : il dépend de son système, de ses applications, de la façon dont on les crée et du marché qui les achète.

| Élément de l'environnement | Ce que ça recouvre |
|---|---|
| Périphériques mobiles | Smartphones, tablettes et autres appareils mobiles |
| Systèmes d'exploitation mobiles | Le logiciel qui fait fonctionner l'appareil (Android et iOS, par exemple) |
| Applications mobiles | Les logiciels conçus pour ces appareils |
| Approches de développement | Les façons de créer une application (natif, web, hybride…, vues dans les séquences suivantes) |
| Marché du mobile | Les acteurs, les investissements, les revenus |

> ⚠️ **Attention.** L'application n'est qu'un des cinq éléments : un environnement mobile est plus large qu'une simple application.


## 2. Applications mobiles et App Stores

Les **applications mobiles** sont des applications logicielles conçues pour fonctionner sur les smartphones, les tablettes et d'autres appareils mobiles. Elles sont disponibles par le biais de plateformes de distribution natives : typiquement des **App Stores** (magasins d'applications), exploités par les propriétaires du système d'exploitation mobile.

| Magasin | Exploité par |
|---|---|
| App Store | Apple (iOS) |
| Google Play | Google (Android) |
| Windows Phone Store | Microsoft (Windows Phone) |
| BlackBerry App World | BlackBerry (BlackBerry OS) |

**Exemple : Que faire pour toucher les utilisateurs d'iPhone et d'Android ?**

Chaque système a son magasin : un éditeur qui vise les deux publics doit publier sur l'App Store et sur Google Play.

Le cours note une évolution : la variété de solutions mobiles a favorisé des environnements fragmentés au départ, mais qui se résument de plus en plus à ceux qui tournent autour d'**Android** et d'**iOS**.


## 3. Les enjeux financiers (chiffres de 2016)

D'après un article du journal Le Monde cité dans le cours :

| Chiffre 2016 | Ce qu'il mesure |
|---|---|
| Plus de 90 milliards | Nouvelles applications téléchargées sur l'App Store et Google Play |
| 35 milliards de dollars (19 444 milliards de francs CFA) | Revenus rapportés aux éditeurs par les stores de Google et d'Apple (jeux, messageries, outils, sites d'information…) |

> ⚠️ **Attention.** Ne confonds pas ces deux chiffres : 90 milliards sont des téléchargements, 35 milliards sont des revenus en dollars.


## 4. Panorama de l'écosystème mobile en 2016

L'écosystème mobile se développe très vite et devient de plus en plus complexe à suivre : une multitude d'intervenants, de prestataires, de supports et d'outils analytiques. Le panorama du cours chiffre cet écosystème :

| Élément | Valeur 2016 |
|---|---|
| Sociétés | plus de 350 |
| Investissement | 28 milliards de dollars |
| Valorisation estimée | 405 milliards de dollars |

Le schéma du cours (« Mobile Foundations Landscape ») classe les acteurs en domaines. Nombre d'acteurs lus sur la diapo :

| Domaine | Acteurs |
|---|---|
| User Acquisition | 81 |
| Monetization | 78 |
| Development | 76 |
| User Engagement | 68 |
| Analytics | 62 |
| UX | 34 |
| Geolocation | 26 |
| API Layer | 21 |
| Attribution | 15 |
| Monitoring | 7 |

Un même acteur peut intervenir dans plusieurs domaines à la fois : c'est pourquoi la somme des acteurs des domaines dépasse 350.

## À retenir

- Un environnement mobile = périphériques, systèmes d'exploitation, applications, approches de développement et marché.
- Les applications sont distribuées par des App Stores exploités par les propriétaires de l'OS : App Store, Google Play, Windows Phone Store, BlackBerry App World.
- En 2016 : plus de 90 milliards de téléchargements et 35 milliards de dollars de revenus via l'App Store et Google Play.
- L'écosystème compte plus de 350 sociétés, 28 milliards de dollars d'investissement et 405 milliards de dollars de valorisation.
- Les environnements fragmentés au départ se résument de plus en plus à Android et iOS.

## Pièges fréquents

- Confondre téléchargements (90 milliards), revenus (35 milliards de dollars), investissement (28 milliards) et valorisation (405 milliards).
- Croire qu'un environnement mobile se limite aux applications.
- Oublier que chaque propriétaire d'OS exploite son propre magasin d'applications.

## Pour s'entraîner

Le quiz et le TD de ce module travaillent ces notions.

---

# Rappel de cours : Environnement mobile – Plateformes et systèmes d'exploitation mobiles


## Objectifs
- Définir un système d'exploitation mobile
- Identifier les principales plateformes mobiles citées
- Comprendre les critères de choix d'une plateforme
- Distinguer les caractéristiques des systèmes présentés

## 1. Qu'est-ce qu'un système d'exploitation mobile ?

Un **système d'exploitation mobile** est un logiciel qui gère un appareil mobile intelligent, comme un smartphone ou une tablette. Les systèmes mobiles modernes reprennent des caractéristiques des systèmes d'exploitation d'ordinateurs personnels et les adaptent aux appareils mobiles : écran tactile, communication cellulaire et fonctions propres à ces appareils.

## 2. Les principales plateformes mobiles présentées

Une plateforme mobile ne se limite pas au système d'exploitation. Elle comprend aussi un environnement de développement et un marché permettant de publier les applications.

| Plateforme | Éditeur | Caractéristiques indiquées dans le support |
|---|---|---|
| Android | Google | Lancé en 2008 ; largement adopté et associé à un environnement de développement basé sur Java dans le cours |
| iOS | Apple | Présenté en 2007 avec l'iPhone ; système propriétaire distribué sur le matériel Apple |
| Windows Phone | Microsoft | Plateforme propriétaire lancée en 2010 ; le support indique l'arrêt de son développement en 2017 |
| BlackBerry OS | BlackBerry | Système propriétaire associé aux appareils BlackBerry ; le support évoque une forte baisse de sa part de marché |

Le support cite également Firefox OS, Sailfish OS et Tizen dans le contexte de la fragmentation du marché.

## 3. Comment choisir une plateforme mobile ?

Le choix de la plateforme est une étape importante avant le développement d'une application. Le cours propose plusieurs critères :

- **Public cible :** connaître les utilisateurs que l'on souhaite atteindre et les appareils qu'ils utilisent.
- **Marché :** examiner la diffusion de chaque plateforme auprès du public visé.
- **Caractéristiques spécifiques :** chaque système et chaque appareil possède des fonctions qui peuvent être utiles au projet.
- **Sécurité et temps de développement :** le choix de la plateforme peut influencer les outils, les possibilités et les efforts nécessaires.

## 4. Une plateforme, c'est aussi un environnement

Pour développer et distribuer une application, une plateforme mobile met généralement à disposition un système d'exploitation, un environnement et des outils de développement, ainsi qu'un magasin ou une plateforme de distribution d'applications.

## À retenir
- Un système d'exploitation mobile gère un smartphone ou une tablette.
- Une plateforme mobile comprend notamment un OS, un environnement de développement et un marché de distribution.
- Android, iOS, Windows Phone et BlackBerry OS sont les plateformes historiques présentées.
- Le choix dépend du public cible, du marché et des caractéristiques techniques recherchées.
- Les parts de marché et situations citées correspondent à la période de rédaction du support.

## Pièges fréquents
- Confondre système d'exploitation et plateforme mobile complète.
- Choisir une plateforme uniquement en fonction de sa popularité.
- Considérer les chiffres historiques du support comme des statistiques actuelles.

## Pour s'entraîner

Le quiz et le TD de ce module travaillent ces notions.

---

# Rappel de cours : Environnement mobile – Les approches de développement mobile



## Objectifs
- Identifier les principales approches de développement mobile
- Comparer les approches native, web et hybride
- Comprendre le développement multiplateforme
- Connaître les avantages et les limites de chaque approche

## 1. Les différentes approches

Le support distingue plusieurs façons de développer une application mobile : le développement natif, le développement web, les solutions hybrides et les solutions multiplateformes, selon les outils utilisés.

Le choix dépend notamment des performances recherchées, des plateformes ciblées, du budget, de la maintenance et des fonctionnalités du téléphone nécessaires.

## 2. L'approche native : « en silo »

Une application native est développée spécifiquement pour un système mobile donné, avec les langages et outils pris en charge par cette plateforme. Le support cite notamment Objective-C ou Swift avec iOS, et Java avec Android dans le contexte de son cours.

**Avantages :**
- bonnes performances ;
- accès aux API natives et aux fonctionnalités de l'appareil (caméra, géolocalisation, gyroscope, etc.) ;
- intégration à l'ergonomie du système ;
- présence possible dans les magasins d'applications ;
- expérience utilisateur adaptée à la plateforme.

**Inconvénients :**
- une version spécifique doit être développée pour chaque système ;
- le coût de développement peut être important ;
- les mises à jour et la maintenance doivent être réalisées pour chaque plateforme.

## 3. L'approche web : « Write Once, Run Anywhere »

L'approche web utilise les technologies web standards : HTML5, CSS et JavaScript. L'application est accessible depuis un navigateur et peut être adaptée à différents écrans grâce au responsive design.

**Avantages :** réutilisation des compétences web, développement partagé entre plusieurs supports, mises à jour du contenu facilitées et adaptation à différents écrans.

**Inconvénients cités dans le support :** accès limité à certaines fonctions natives, accès par navigateur, absence de présence directe dans les stores dans la forme web décrite et dépendance à une connexion Internet pour accéder au contenu distant.

## 4. L'approche hybride

Une application hybride est principalement construite avec HTML, CSS et JavaScript, puis intégrée dans un conteneur natif.

Elle combine une partie web et une enveloppe native. Des outils comme PhoneGap ou Cordova sont cités dans le support. Cette approche cherche à réutiliser une grande partie du code tout en permettant de distribuer l'application sous forme d'application mobile et d'accéder à certaines fonctionnalités natives.

## 5. Comparaison des approches

| Critère | Native | Web | Hybride |
|---|---|---|---|
| Technologies | Langages et outils propres à la plateforme | HTML, CSS, JavaScript | Technologies web dans un conteneur natif |
| Installation | Application installée | Accès par navigateur | Application installable |
| Performances | Généralement élevées | Dépendent du navigateur et du réseau | Dépendent de la WebView et de la solution |
| Accès aux fonctions du téléphone | API natives | Plus limité dans le modèle présenté | Accès à certaines fonctions par des interfaces |
| Réutilisation du code | Plus faible entre plateformes | Forte | Importante |
| Maintenance | Plusieurs versions à maintenir | Mise à jour centralisée du site | Projet commun, avec adaptations possibles |

## 6. Les défis du développement mobile

Le support attire l'attention sur la diversité des systèmes et des appareils, les différences de taille et de résolution des écrans, la nécessité de maintenir une bonne expérience utilisateur, les performances, l'accès aux fonctionnalités matérielles et le coût de développement et de maintenance.

## À retenir
- Le natif est spécifique à une plateforme et donne accès aux fonctionnalités natives.
- Le web utilise HTML, CSS et JavaScript et fonctionne dans un navigateur.
- L'hybride associe une application web à un conteneur natif.
- Le choix doit tenir compte du public, des fonctionnalités, des performances, du budget et de la maintenance.
- Le responsive design adapte une interface à plusieurs tailles d'écran.

## Pièges fréquents
- Confondre une application web mobile et une application hybride.
- Croire que le natif est automatiquement multiplateforme.
- Croire que toutes les applications hybrides ont les mêmes performances.
- Oublier que le développement natif sur plusieurs systèmes peut multiplier les coûts.

## Pour s'entraîner

Le quiz et le TD de ce module travaillent ces notions.

---

# Rappel de cours : Environnement mobile – Les environnements de développement intégrés (IDE) pour le mobile


## Objectifs
- Définir le rôle d'un environnement de développement intégré
- Associer les outils aux plateformes mobiles
- Identifier les langages et outils cités
- Comprendre le rôle des émulateurs et des outils de test

## 1. Qu'est-ce qu'un EDI ?

Un **environnement de développement intégré (EDI ou IDE)** regroupe plusieurs outils permettant de développer une application dans un même environnement.

Le support cite les éditeurs et outils de développement, les outils de test (notamment les tests unitaires), les outils de profilage des performances, les outils de gestion de versions (Git, SVN et CVS), les émulateurs et les outils d'accès aux capteurs comme le GPS et l'accéléromètre.

## 2. Les outils selon les plateformes

| Plateforme ou approche | Environnement cité | Langage ou technologie cité |
|---|---|---|
| Android | Android Studio, Eclipse, Visual Studio, NetBeans | Java dans le support |
| iOS | Xcode | Objective-C ; le support mentionne également les API Carbon et Cocoa |
| BlackBerry | BlackBerry Java Development Environment | Java |
| Multiplateforme | Xamarin | C# |
| Hybride et web | PhoneGap / Apache Cordova | HTML, CSS et JavaScript |
| Multiplateforme | Appcelerator Titanium | JavaScript |
| Mobile multiplateforme | WinDev Mobile | WLangage |

## 3. Les outils Android et iOS

Android Studio est présenté comme un environnement de développement pour Android. Le support cite également Eclipse et Visual Studio. Le JDK fournit les outils Java nécessaires dans l'environnement décrit et le SDK Android fournit les outils et composants propres au développement Android.

Xcode est l'environnement présenté pour les applications iOS. Le support le décrit comme un environnement pour Mac OS X et cite Objective-C ainsi que les API Carbon et Cocoa.

## 4. Les outils multiplateformes et hybrides

- **Xamarin :** permet de développer des applications multiplateformes avec C#. Le support met en avant le partage de code.
- **PhoneGap / Apache Cordova :** encapsule une application web dans un conteneur natif et permet d'utiliser des API liées à l'appareil.
- **Appcelerator Titanium :** propose une API JavaScript unifiée pour développer des applications mobiles.
- **WinDev Mobile :** environnement orienté vers le développement d'applications mobiles et la gestion de bases de données embarquées, avec le WLangage dans le support.

## 5. Émulateur et outils de test

Un émulateur reproduit virtuellement un appareil mobile. Il permet de tester une application sans disposer systématiquement de l'appareil physique.

Les outils de test servent à vérifier le comportement de l'application. Les outils de profilage aident à examiner ses performances. Les outils de gestion de versions facilitent le suivi des modifications du code.

## À retenir
- Un EDI réunit les outils nécessaires au développement d'une application.
- Android Studio est cité pour Android et Xcode pour iOS.
- Xamarin utilise C# dans le support ; Cordova/PhoneGap s'appuie sur les technologies web.
- Les émulateurs permettent de tester virtuellement une application.
- Les outils de test, de profilage et de gestion de versions accompagnent le développement.

## Pièges fréquents
- Confondre un langage de programmation et un IDE.
- Confondre le SDK (ensemble d'outils de développement) et l'IDE (environnement qui rassemble des outils).
- Croire que l'émulateur remplace entièrement les tests sur appareil réel.
- Associer un outil à une plateforme sans vérifier les technologies indiquées dans le support.

## Pour s'entraîner

Le quiz et le TD de ce module travaillent ces notions.

---

# Matière : HTML et CSS

Cette section regroupe les rappels des 9 modules de la matière.

---

# Rappel de cours : HTML et CSS – Introduction à HTML et CSS



## Objectifs

- Retracer l'historique de HTML et de CSS
- Définir les concepts de base liés à HTML
- Reconnaître la structure d'un document HTML
- Installer un éditeur et un serveur web local
- Lancer une page HTML depuis un navigateur

## 1. HTML et CSS : qui fait quoi ?

**HTML** (HyperText Markup Language) est le langage de balisage standard pour créer des pages web. Il décrit la **structure** des pages avec du balisage. Il permet de formater du texte, d'ajouter des graphiques, de créer des liens, des formulaires, des blocs, etc., et d'enregistrer le tout dans un fichier texte qu'un navigateur peut lire et afficher.

**CSS** (Cascading Style Sheets, feuilles de style en cascade) est un langage qui décrit la **présentation** des documents HTML et XML.

| Langage | Rôle |
|---|---|
| HTML | La structure et le contenu des pages |
| CSS | La présentation (couleurs, mise en page…) |


## 2. Un peu d'histoire

Selon le cours, Tim Berners-Lee, physicien du CERN, développe les protocoles du World Wide Web, puis crée le HTML. Ce langage est issu d'un sous-ensemble du SGML et s'appuie sur les travaux de Ted Nelson, à l'origine du terme **hypertexte** (1965).

En 1993, l'explosion d'Internet a lieu avec la sortie du navigateur (browser) **Mosaic** du NCSA. Les feuilles de style CSS sont développées par le **W3C** (World Wide Web Consortium), qui lance la version initiale le 17 décembre 1996. On est actuellement à la version 5 pour HTML et à la version 3 pour CSS.

| Version | Année |
|---|---|
| HTML | 1991 |
| HTML 2.0 | 1995 |
| HTML 3.2 | 1997 |
| HTML 4.01 | 1999 |
| XHTML | 2000 |
| HTML5 | 2014 |

> ⚠️ **Attention.** Les dates varient selon les sources : le cours d'Introduction au web place les travaux de Tim Berners-Lee vers 1990, celui-ci en 1992. Retiens surtout les noms et l'ordre des événements.


## 3. Structure d'un document HTML

**Exemple : Un premier document**

Voici la page minimale utilisée en TP.

```html
<!DOCTYPE html>
<html>
<head>
<title>Titre de la page</title>
</head>
<body>
<h1>Ma premiere entête</h1>
<p>Mon premier paragraphe.</p>
</body>
</html>
```

| Élément | Rôle |
|---|---|
| <!DOCTYPE html> | Déclare que le document est du HTML5 |
| <html> | Élément racine de la page |
| <head> | Contient des méta-informations sur le document |
| <title> | Spécifie le titre du document (affiché dans l'onglet) |
| <body> | Contient le contenu visible de la page |
| <h1> | Définit un gros titre |
| <p> | Définit un paragraphe |


## 4. Les balises HTML

Les balises HTML sont des noms d'éléments entourés de chevrons. Syntaxe : `<nomelement> le contenu </nomelement>`. Elles vont normalement par paire, comme `<b>` et `</b>` : la première est la **balise de début**, la seconde la **balise de fin**. La balise de fin s'écrit comme celle de début, avec une barre oblique avant le nom.

Un **document HTML** est un fichier d'extension `.htm` ou `.html`, qui contient des balises HTML et du texte brut. On l'appelle aussi une **page web**. Le but d'un navigateur est de lire ces documents et de les afficher : il **n'affiche pas les balises**, il les utilise pour interpréter le contenu.


## 5. La déclaration DOCTYPE

La déclaration `<!DOCTYPE>` représente le type de document et aide les navigateurs à afficher correctement les pages. Elle ne doit apparaître qu'**une seule fois**, tout en haut de la page, avant les balises HTML, et n'est **pas sensible à la casse**. Pour HTML5, c'est `<!DOCTYPE html>`.


## 6. Éditeurs, serveur et navigateur

| Outil | À retenir |
|---|---|
| Éditeurs professionnels | Dreamweaver, Visual Studio… Éditeurs WYSIWYG (« What You See Is What You Get ») : BlueGriffon, Dreamweaver. |
| Éditeurs simples | Notepad++, TextEdit (Mac), Sublime Text. Le cours recommande un simple éditeur de texte pour apprendre. |
| Serveur web local | XAMPP : un serveur web local (Apache), un serveur FTP et un serveur de messagerie. Libre, téléchargeable sur apachefriends.org. |
| Navigateur | Lit et affiche les documents HTML : Chrome, Firefox, Internet Explorer… |

Une page HTML créée en local peut être vue avec n'importe quel navigateur, sans serveur web. Mais travailler avec un serveur local vous rapproche de la réalité.


## 7. En pratique (TP 1)

**Exemple : Installer XAMPP et tester une page**

Les étapes du TP :

```html
1. Télécharger et installer XAMPP
2. Démarrer le serveur Apache
3. Créer un dossier « monsite » dans le dossier htdocs de XAMPP
4. Y placer la page exple1.html
5. Ouvrir http://localhost/monsite dans le navigateur
```

> ⚠️ **Attention.** Le TP écrit « c:\xampp\hdocs » : le dossier s'appelle htdocs.

## À retenir

- HTML décrit la structure des pages, CSS décrit leur présentation.
- Un document HTML est un fichier .html contenant du texte et des balises ; le navigateur interprète les balises sans les afficher.
- Structure minimale : DOCTYPE, html, head (avec title), body.
- Les balises vont par paire : la balise de fin porte une barre oblique avant le nom.
- DOCTYPE : une seule fois, en haut de page, pas sensible à la casse ; <!DOCTYPE html> pour HTML5.
- XAMPP donne un serveur web local ; on peut aussi tester sans serveur.

## Pièges fréquents

- Ne pas mettre le gros titre visible (h1) dans le head : il va dans le body.
- Le title du head n'est pas le gros titre de la page : c'est le titre affiché dans l'onglet.
- Oublier la barre oblique de la balise de fin.
- Confondre HTML (structure) et CSS (présentation).
- Croire qu'un serveur web est obligatoire pour afficher une page HTML locale.

## Pour s'entraîner

Le quiz et le TD de ce module travaillent ces notions.

---

# Rappel de cours : HTML et CSS – Les éléments et attributs HTML


## Objectifs
- Comprendre la notion d'élément et d'attribut HTML
- Utiliser les titres, paragraphes et mises en forme de texte
- Créer des listes et des liens
- Distinguer les éléments de bloc et les éléments en ligne

## 1. Les éléments HTML

Un document HTML est composé d'éléments. La plupart sont écrits avec une balise ouvrante, du contenu et une balise fermante.

```html
<p>Bienvenue sur mon site</p>
```

Ici, `p` est le nom de l'élément, le texte est son contenu et `</p>` marque sa fermeture. Certains éléments sont vides et ne contiennent pas de texte entre deux balises, par exemple l'élément d'image `img`.

## 2. Les attributs HTML

Un **attribut** apporte une information supplémentaire à un élément. Il est généralement placé dans la balise ouvrante sous la forme `nom="valeur"`.

```html
<a href="https://www.ugb.sn">Visiter le site</a>
```

L'attribut `href` indique la destination du lien. Un attribut peut préciser une adresse, un identifiant, une classe, une dimension ou une information utile à l'affichage.

| Attribut | Rôle général |
|---|---|
| `id` | Identifie un élément de façon unique dans la page |
| `class` | Associe un élément à une ou plusieurs classes |
| `style` | Définit un style directement sur l'élément |
| `title` | Fournit une information complémentaire |
| `href` | Indique la destination d'un lien |
| `src` | Indique la source d'une ressource, par exemple une image |
| `width` et `height` | Indiquent des dimensions |

## 3. Les titres et les paragraphes

Les titres HTML vont de `<h1>` à `<h6>`. `<h1>` représente le titre de niveau le plus important et les niveaux suivants organisent les sous-sections. La balise `<p>` définit un paragraphe.

Les balises de titre structurent le document : elles ne doivent pas être choisies uniquement pour obtenir une taille de texte particulière.

## À retenir
- Un élément HTML est construit à partir de balises et de contenu.
- Un attribut apporte une information supplémentaire à un élément.
- `href` indique la destination d'un lien ; `src` indique la source d'une ressource.
- `id` identifie un élément et `class` permet de regrouper plusieurs éléments pour leur appliquer un style.
- Les titres organisent la hiérarchie du contenu.

## Pièges fréquents
- Confondre une balise et un attribut.
- Placer un attribut à l'extérieur de la balise ouvrante.
- Utiliser plusieurs fois le même `id` dans une page.
- Choisir les titres uniquement pour leur apparence plutôt que pour organiser le contenu.

## Pour s'entraîner

Le quiz et le TD de ce module travaillent ces notions.

---

# Rappel de cours : HTML et CSS – Jeux de caractères, symboles et métadonnées



## Objectifs
- Comprendre les jeux de caractères
- Afficher les caractères réservés grâce aux entités
- Identifier les métadonnées d'un document HTML
- Comprendre la structure d'une URL et son encodage

## 1. Les jeux de caractères

Un jeu de caractères associe des caractères à des codes permettant de les représenter et de les traiter par un ordinateur.

| Encodage | À retenir |
|---|---|
| ASCII | Jeu de caractères de base, limité à un ensemble de caractères |
| ANSI / Windows-1252 | Encodage historique utilisé par Windows, avec 256 codes |
| ISO-8859-1 | Encodage sur 256 caractères, utilisé notamment avec HTML 4 |
| UTF-8 | Encodage Unicode qui permet de représenter les caractères de nombreuses langues |
| UTF-16 et UTF-32 | Autres formes d'encodage Unicode citées dans le support |

Le support indique UTF-8 comme encodage par défaut de HTML5. On le déclare avec :

```html
<meta charset="UTF-8">
```

## 2. Les entités HTML

Certains caractères sont réservés par HTML. Les signes `<` et `>` servent à délimiter les balises. Pour les afficher comme du texte, il faut utiliser des **entités de caractères**.

Syntaxes : `&entity_name;` (entité nommée) ou `&#entity_number;` (entité numérique).

| Caractère | Entité nommée | Entité numérique |
|---|---|---|
| Espace insécable | `&nbsp;` | `&#160;` |
| `<` | `&lt;` | `&#60;` |
| `>` | `&gt;` | `&#62;` |
| `&` | `&amp;` | `&#38;` |
| `€` | `&euro;` | `&#8364;` |
| `©` | `&copy;` | `&#169;` |

Les noms des entités sont sensibles à la casse.

## 3. Les métadonnées : l'élément head

Les métadonnées sont des informations sur le document. Elles ne sont généralement pas affichées dans le contenu de la page. Elles sont placées dans `<head>`.

- `<title>` : titre affiché dans l'onglet du navigateur ;
- `<meta>` : jeu de caractères, description, mots-clés, auteur ou autres informations ;
- `<style>` : styles internes ;
- `<link>` : lien vers une ressource externe, notamment une feuille CSS ;
- `<script>` : inclusion ou écriture de code JavaScript ;
- `<base>` : définit une URL de base pour les liens relatifs.

```html
<head>
    <meta charset="UTF-8">
    <meta name="description" content="Présentation de mon site">
    <title>Mon site</title>
    <link rel="stylesheet" href="style.css">
</head>
```

## 4. La balise viewport

Le **viewport** est la zone visible d'une page web sur l'écran de l'utilisateur. Sa taille varie selon l'appareil.

```html
<meta name="viewport" content="width=device-width, initial-scale=1.0">
```

`width=device-width` adapte la largeur de la page à celle de l'appareil ; `initial-scale=1.0` définit le niveau de zoom initial.

## 5. Les URL

Une **URL (Uniform Resource Locator)** est une adresse qui permet de localiser une ressource sur le Web.

```text
protocole://hôte.domaine:port/chemin/fichier
```

| Partie | Rôle |
|---|---|
| Protocole | Type de service utilisé, par exemple HTTP |
| Hôte | Désigne l'hôte du domaine |
| Domaine | Nom du domaine |
| Port | Numéro de port du service |
| Chemin | Emplacement de la ressource sur le serveur |
| Fichier | Nom du document ou de la ressource |

Le support cite `http`, `https`, `ftp` et `file`. HTTPS est présenté comme la version sécurisée des pages web.

## 6. L'encodage des URL

L'encodage remplace certains caractères par `%` suivi de deux chiffres hexadécimaux. Par exemple, un espace est généralement encodé sous la forme `%20`. Cela permet de représenter les caractères particuliers dans une URL.

## À retenir
- UTF-8 est l'encodage recommandé dans le support pour HTML5.
- Les entités permettent d'afficher les caractères réservés comme `<`, `>` et `&`.
- Les métadonnées sont placées dans `head` et décrivent le document.
- `meta viewport` aide à adapter la page à la largeur de l'écran.
- Une URL localise une ressource et comprend notamment un protocole, un domaine et un chemin.
- L'encodage d'URL transforme les caractères particuliers en séquences `%XX`.

## Pièges fréquents
- Oublier le point-virgule à la fin d'une entité.
- Confondre `head` et `body`.
- Oublier la déclaration UTF-8.
- Confondre HTTP et HTTPS.

## Pour s'entraîner

Le quiz et le TD de ce module travaillent ces notions.

---

# Rappel de cours : HTML et CSS – Les styles et couleurs en HTML


## Objectifs
- Appliquer un style à un élément HTML
- Connaître les balises de mise en forme
- Comprendre les différentes représentations des couleurs
- Distinguer les éléments de sens et les éléments de présentation

## 1. L'attribut style

L'attribut `style` permet d'appliquer directement des propriétés CSS à un élément HTML.

```html
<element style="propriete: valeur;">
```

Exemples :

```html
<body style="background-color: yellow;">
<h1 style="color: blue;">Un titre bleu</h1>
<p style="font-family: courier;">Un paragraphe</p>
```

Quelques propriétés citées : `background-color` (fond), `color` (texte), `font-family` (police), `font-size` (taille) et `text-align` (alignement).

## 2. Les balises de formatage

| Balise | Rôle |
|---|---|
| `<b>` | Texte en gras |
| `<strong>` | Texte important |
| `<i>` | Texte en italique |
| `<em>` | Texte mis en valeur |
| `<small>` | Texte de petite taille |
| `<sub>` | Texte en indice |
| `<sup>` | Texte en exposant |
| `<ins>` | Texte inséré |
| `<del>` | Texte supprimé |
| `<mark>` | Texte surligné |

Le support présente également des éléments destinés à afficher du contenu informatique, comme `<code>`, `<kbd>`, `<samp>`, `<var>` et `<pre>`. `<strong>` et `<em>` ont une signification particulière : ils indiquent l'importance et la mise en valeur du contenu, au-delà de l'apparence visuelle.

## 3. Les balises et attributs obsolètes

Le support recommande d'éviter plusieurs anciennes balises et attributs, notamment `<center>`, `<font>`, `<basefont>` ainsi que les attributs de présentation `align`, `bgcolor` et `color`. La présentation doit plutôt être réalisée avec CSS.

## 4. Les représentations des couleurs

Les couleurs peuvent être définies par des noms prédéfinis, des valeurs RGB, HEX, HSL, RGBA ou HSLA.

Exemples :

```html
<h1 style="background-color: tomato;">Titre</h1>
<h1 style="background-color: #ff6347;">Titre</h1>
<h1 style="background-color: rgb(255, 99, 71);">Titre</h1>
```

## 5. RGB et RGBA

RGB signifie Rouge, Vert et Bleu. Chaque composante est représentée par une valeur comprise entre 0 et 255.

```css
color: rgb(255, 0, 0);
```

RGBA ajoute une quatrième composante, appelée **alpha**, qui règle la transparence. La valeur alpha va de 0 (transparent) à 1 (opaque).

```css
background-color: rgba(255, 0, 0, 0.5);
```

## 6. HSL et HSLA

HSL repose sur trois composantes :
- **H (Hue) :** teinte, exprimée en degrés sur un cercle de 0° à 360° ;
- **S (Saturation) :** saturation, exprimée en pourcentage ;
- **L (Lightness) :** luminosité, exprimée en pourcentage.

HSLA ajoute la transparence alpha.

## À retenir
- `style` permet d'appliquer du CSS directement dans une balise.
- Les éléments de formatage peuvent mettre en évidence ou donner du sens à un texte.
- Les anciennes balises de présentation sont à éviter au profit du CSS.
- Une couleur peut être exprimée par un nom, une valeur HEX, RGB ou HSL.
- RGBA et HSLA ajoutent la transparence grâce à alpha.

## Pièges fréquents
- Confondre RGB et HEX.
- Oublier que les composantes RGB vont de 0 à 255.
- Confondre saturation et luminosité en HSL.
- Utiliser des balises obsolètes au lieu des propriétés CSS.

## Pour s'entraîner

Le quiz et le TD de ce module travaillent ces notions.

---

# Rappel de cours : HTML et CSS – Les feuilles de style CSS



## Objectifs
- Définir une feuille de style CSS
- Comprendre la structure d'une règle CSS
- Intégrer du CSS dans un document HTML
- Utiliser les sélecteurs et les propriétés courantes

## 1. Qu'est-ce que CSS ?

CSS signifie **Cascading Style Sheets**, ou feuilles de style en cascade. CSS décrit la manière dont les éléments HTML doivent être présentés à l'écran ou sur d'autres supports.

La séparation entre le contenu HTML et la présentation CSS facilite la conception, la maintenance et l'accessibilité d'un site.

## 2. La structure d'une règle CSS

Une règle CSS est composée d'un **sélecteur**, qui désigne l'élément à mettre en forme, et d'une **déclaration**, qui indique la propriété et sa valeur.

```css
h1 {
    color: blue;
}
```

`h1` est le sélecteur, `color` la propriété et `blue` la valeur. On peut regrouper plusieurs sélecteurs avec une virgule et plusieurs déclarations avec un point-virgule.

## 3. Les trois méthodes d'intégration

**CSS en ligne :** le style est écrit directement dans l'attribut `style` d'un élément.

```html
<h1 style="color: blue;">Titre bleu</h1>
```

**CSS interne :** les règles sont placées dans `<style>` à l'intérieur de `<head>`.

```html
<head>
    <style>
        body { background-color: powderblue; }
        h1 { color: blue; }
    </style>
</head>
```

**CSS externe :** les règles sont écrites dans un fichier séparé, par exemple `styles.css`, puis reliées au document.

```html
<link rel="stylesheet" href="styles.css">
```

Le CSS externe est la méthode la plus courante dans le support pour séparer les styles du contenu HTML et faciliter leur réutilisation.

## 4. Quelques propriétés CSS importantes

| Propriété | Rôle |
|---|---|
| `font-family` | Définit la police |
| `font-style` | Définit le style de la police |
| `font-weight` | Définit l'épaisseur du texte |
| `font-size` | Définit la taille du texte |
| `text-align` | Aligne le texte |
| `text-decoration` | Ajoute ou retire une décoration |
| `text-transform` | Transforme la casse du texte |
| `color` | Définit la couleur du texte |
| `background-color` | Définit la couleur de fond |
| `background-image` | Définit une image de fond |
| `border-style` | Définit le style de bordure |
| `border-width` | Définit l'épaisseur de bordure |
| `border-color` | Définit la couleur de bordure |
| `margin-top`, `margin-bottom`, etc. | Définissent les marges |
| `float` | Fait flotter un élément à gauche ou à droite |

Le support cite plusieurs unités : `em`, `ex`, `px`, `cm`, `mm`, `pt` et `pc`.

## 5. Les classes CSS

L'attribut `class` permet de regrouper plusieurs éléments afin de leur appliquer un style commun. Dans le CSS, le nom d'une classe est précédé d'un point.

```html
<p class="rouge">Texte rouge</p>
```

```css
.rouge {
    color: red;
}
```

On peut aussi cibler un type d'élément précis appartenant à une classe : `p.entete`.

## 6. Les identifiants CSS

L'attribut `id` identifie un élément de manière unique dans une page. Dans le CSS, le sélecteur d'identifiant est précédé du symbole `#`.

```html
<p id="entete">Un texte</p>
```

```css
#entete {
    color: red;
}
```

Un même identifiant ne doit pas être attribué à plusieurs éléments d'une même page.

## À retenir
- CSS contrôle la présentation des éléments HTML.
- Une règle CSS comprend un sélecteur et une ou plusieurs déclarations.
- Les trois méthodes sont le CSS en ligne, interne et externe.
- Une classe est ciblée avec `.` ; un identifiant est ciblé avec `#`.
- `class` peut être réutilisé sur plusieurs éléments ; `id` doit identifier un seul élément dans la page.

## Pièges fréquents
- Oublier les accolades d'une règle CSS.
- Oublier le point-virgule entre les déclarations.
- Écrire `#` devant une classe ou `.` devant un identifiant.
- Utiliser le même `id` sur plusieurs éléments.
- Confondre une propriété CSS avec sa valeur.

## Pour s'entraîner

Le quiz et le TD de ce module travaillent ces notions.

---

# Rappel de cours : HTML et CSS – Les éléments multimédias en HTML


## Objectifs
- Créer des liens hypertextes
- Afficher une image
- Intégrer une page web dans une autre
- Ajouter un contenu audio ou vidéo

## 1. Les liens hypertextes

Un lien hypertexte permet de passer d'une page à une autre ou de se déplacer vers une autre partie du document. Il est défini avec la balise `<a>` et l'attribut `href`.

```html
<a href="https://www.ugb.sn">Visiter le site de l'UGB</a>
```

L'attribut `href` indique la destination du lien. Le contenu placé entre les balises constitue le texte ou l'élément cliquable.

## 2. Les images

La balise `<img>` permet d'afficher une image dans une page web.

```html
<img src="images/photo.jpg" alt="Description de la photo">
```

- `src` indique l'emplacement du fichier image ;
- `alt` fournit un texte alternatif décrivant l'image.

Le fichier image doit être accessible à l'emplacement indiqué. Si le navigateur ne le trouve pas, l'image ne peut pas être affichée. Le support rappelle que chaque image constitue un fichier supplémentaire à charger : il faut donc les utiliser avec soin.

## 3. Les éléments picture et source

Le support présente l'élément `<picture>` avec plusieurs éléments `<source>`. Cette structure permet de proposer différentes images selon certaines conditions d'affichage, par exemple la largeur de l'écran. Un élément `<img>` est conservé comme image de remplacement.

## 4. Les iframes

Une **iframe** permet d'afficher une page web à l'intérieur d'une autre page.

```html
<iframe src="page.html" width="300" height="200"></iframe>
```

Les attributs `width` et `height` définissent la largeur et la hauteur. Le support indique que les dimensions peuvent être exprimées en pixels ou en pourcentage.

Une iframe peut également servir de cible à un lien : l'attribut `target` du lien doit correspondre au nom donné à l'iframe avec l'attribut `name`.

## 5. L'audio et la vidéo en HTML5

| Élément | Rôle |
|---|---|
| `<audio>` | Intègre un contenu sonore |
| `<video>` | Intègre une vidéo ou un film |
| `<source>` | Indique une ressource multimédia à utiliser |

Ces éléments permettent d'intégrer directement des contenus audio et vidéo dans une page web.

## À retenir
- `<a>` crée un lien et `href` indique sa destination.
- `<img>` affiche une image ; `src` indique son fichier et `alt` décrit l'image.
- `<picture>` et `<source>` permettent de proposer différentes ressources selon les conditions.
- `<iframe>` affiche une page dans une autre page.
- `<audio>`, `<video>` et `<source>` sont les éléments multimédias HTML5 cités.

## Pièges fréquents
- Oublier l'attribut `src` ou indiquer un mauvais chemin d'image.
- Oublier le texte alternatif `alt`.
- Confondre `href` (destination d'un lien) et `src` (source d'une ressource).
- Utiliser un `target` qui ne correspond pas au `name` de l'iframe.
- Oublier qu'un fichier multimédia doit être accessible au navigateur.

## Pour s'entraîner

Le quiz et le TD de ce module travaillent ces notions.

---

# Rappel de cours : HTML et CSS – Les tableaux et les listes


## Objectifs
- Présenter des données sous forme de tableau
- Utiliser les différents types de listes HTML
- Personnaliser les tableaux et les listes avec CSS
- Construire un menu à partir d'une liste

## 1. Les tableaux HTML

Un tableau HTML est défini par la balise `<table>`.

| Balise | Rôle |
|---|---|
| `<table>` | Déclare le tableau |
| `<tr>` | Définit une ligne |
| `<th>` | Définit une cellule d'en-tête |
| `<td>` | Définit une cellule de données |
| `<caption>` | Ajoute une légende au tableau |

Exemple :

```html
<table>
    <caption>Liste des étudiants</caption>
    <tr>
        <th>Prénom</th>
        <th>Nom</th>
    </tr>
    <tr>
        <td>Aïcha</td>
        <td>Diop</td>
    </tr>
</table>
```

Les cellules `<td>` peuvent contenir différents éléments HTML : texte, images, listes ou même d'autres tableaux.

## 2. Mettre en forme un tableau

Le support présente plusieurs propriétés CSS :

- `border` : ajoute une bordure ;
- `border-collapse: collapse` : fusionne les bordures voisines ;
- `padding` : définit l'espace entre le contenu et les bordures d'une cellule ;
- `text-align` : règle l'alignement du texte ;
- `border-spacing` : définit l'espace entre les cellules.

Les attributs `colspan` et `rowspan` permettent de fusionner une cellule sur plusieurs colonnes ou plusieurs lignes. `colspan="2"` signifie deux colonnes ; `rowspan="2"` signifie deux lignes.

## 3. Les trois types de listes

**Liste non ordonnée :** créée avec `<ul>`. Chaque élément est défini avec `<li>`.

```html
<ul>
    <li>Café</li>
    <li>Thé</li>
    <li>Lait</li>
</ul>
```

La propriété CSS `list-style-type` permet de modifier les marqueurs : `disc`, `circle`, `square` ou `none`.

**Liste ordonnée :** créée avec `<ol>`. Les éléments sont également définis avec `<li>`. L'attribut `type` permet de choisir la forme de la numérotation : `1`, `A`, `a`, `I` ou `i`. L'attribut `start` permet de choisir le numéro de départ.

**Liste descriptive :** elle présente des termes accompagnés de leurs descriptions. `<dl>` définit la liste, `<dt>` définit le terme et `<dd>` sa description.

```html
<dl>
    <dt>HTML</dt>
    <dd>Langage de balisage des pages web.</dd>
</dl>
```

## 4. Créer un menu avec une liste

Une liste non ordonnée peut être transformée en menu de navigation grâce à CSS. Le principe consiste à retirer les marqueurs avec `list-style-type: none`, organiser les éléments horizontalement, transformer les liens en blocs cliquables, puis définir les couleurs et espacements. Le pseudo-sélecteur `:hover` permet d'ajouter un effet au survol.

## À retenir
- `<table>` contient le tableau, `<tr>` les lignes, `<th>` les en-têtes et `<td>` les données.
- `colspan` fusionne des colonnes ; `rowspan` fusionne des lignes.
- `<ul>` crée une liste non ordonnée, `<ol>` une liste ordonnée et `<dl>` une liste descriptive.
- `<li>` représente un élément de liste.
- Une liste peut servir de base à un menu de navigation avec CSS.

## Pièges fréquents
- Confondre `<th>` et `<td>`.
- Oublier de placer les lignes dans un tableau.
- Confondre `colspan` et `rowspan`.
- Utiliser `<ul>` lorsqu'une numérotation est nécessaire, ou inversement.
- Oublier que `<dt>` désigne le terme et `<dd>` sa description.

## Pour s'entraîner

Le quiz et le TD de ce module travaillent ces notions.

---

# Rappel de cours : HTML et CSS – La mise en page en HTML



## Objectifs
- Regrouper des éléments avec `div` et `span`
- Distinguer les éléments de bloc et les éléments en ligne
- Reconnaître les éléments sémantiques HTML5
- Identifier les principales techniques de mise en page
- Comprendre le responsive design

## 1. Les éléments de bloc et les éléments en ligne

Les éléments HTML peuvent être classés selon leur comportement d'affichage.

- **Élément de niveau bloc :** commence généralement sur une nouvelle ligne.
- **Élément de niveau ligne :** s'affiche dans le flux du texte sans provoquer automatiquement un saut de ligne.

Le support cite notamment `<h1>`, `<p>`, `<ul>` et `<table>` comme éléments de bloc, et `<b>`, `<td>`, `<a>` et `<img>` comme éléments en ligne dans les exemples étudiés.

## 2. L'élément div

`<div>` est un conteneur de niveau bloc qui permet de regrouper plusieurs éléments HTML. Il n'a pas de signification particulière par lui-même. Il est utilisé avec CSS pour appliquer une présentation à un ensemble d'éléments ou organiser les grandes parties d'une page.

```html
<div style="background-color: black; color: white; padding: 20px;">
    <h2>Dakar</h2>
    <p>Dakar est la capitale du Sénégal.</p>
</div>
```

## 3. L'élément span

`<span>` est un conteneur de niveau ligne. Il permet de cibler une partie d'un texte pour lui appliquer un style particulier.

```html
<p>Le <span style="color: green;">vert</span> est ma couleur préférée.</p>
```

Contrairement à `div`, `span` ne provoque pas un saut de ligne.

## 4. Les éléments sémantiques HTML5

| Élément | Rôle |
|---|---|
| `<header>` | En-tête d'un document ou d'une section |
| `<nav>` | Zone de navigation |
| `<section>` | Section d'un document |
| `<article>` | Contenu autonome, comme un article |
| `<aside>` | Contenu complémentaire ou latéral |
| `<footer>` | Pied de page ou de section |
| `<details>` | Détails supplémentaires |
| `<summary>` | Résumé ou titre associé à `details` |

Ces éléments aident à organiser et à décrire la structure de la page.

## 5. Les techniques de mise en page

Le support présente quatre techniques : les tableaux HTML, la propriété CSS `float`, les frameworks CSS et les boîtes flexibles CSS (**Flexbox**).

Les tableaux servent à présenter des données tabulaires ; le support déconseille de les utiliser pour organiser toute la mise en page d'un site, car cela rend le code difficile à maintenir.

`float` permet de faire flotter un élément à gauche ou à droite. Le support rappelle que l'utilisation de `float` et de `clear` demande de bien comprendre le flux du document.

Des frameworks comme Bootstrap ou W3.CSS permettent de créer rapidement des mises en page en utilisant des règles et composants préparés.

Flexbox est un mode de mise en page CSS qui facilite l'organisation des éléments et leur adaptation à différentes tailles d'écran.

## 6. Le responsive web design

Le **Responsive Web Design** consiste à adapter une page web aux différents écrans : ordinateur, tablette et téléphone. HTML et CSS permettent de redimensionner, masquer, agrandir, réduire ou déplacer certains contenus pour obtenir une présentation adaptée à l'appareil.

## À retenir
- `div` regroupe des éléments de niveau bloc ; `span` cible une partie de contenu en ligne.
- Les éléments de bloc et en ligne ne se comportent pas de la même façon.
- Les éléments sémantiques HTML5 décrivent les grandes zones du document.
- Les tableaux sont destinés aux données tabulaires, pas à la mise en page générale.
- `float`, les frameworks CSS et Flexbox sont des techniques de mise en page.
- Le responsive design adapte le contenu à différentes tailles d'écran.

## Pièges fréquents
- Utiliser `div` et `span` comme s'ils avaient le même comportement.
- Utiliser des tableaux pour construire toute la structure d'un site.
- Confondre `section`, `article` et `nav`.
- Oublier que le responsive design concerne plusieurs tailles d'écran et appareils.

## Pour s'entraîner

Le quiz et le TD de ce module travaillent ces notions.

---

# Rappel de cours : HTML et CSS – Les formulaires HTML



## Objectifs
- Déclarer un formulaire HTML
- Comprendre les attributs de l'élément `form`
- Utiliser les champs de saisie
- Regrouper des champs
- Comprendre les méthodes de traitement des formulaires

## 1. À quoi sert un formulaire ?

Un formulaire HTML permet à l'utilisateur de saisir des informations et de les transmettre à une destination, généralement un serveur. Il peut contenir des champs de texte, des mots de passe, des cases à cocher, des boutons radio, des listes déroulantes et des boutons d'envoi.

Un formulaire est déclaré avec l'élément `<form>`.

```html
<form action="page.php" method="post">
    <!-- Les champs du formulaire -->
</form>
```

## 2. Les attributs de form

| Attribut | Rôle |
|---|---|
| `action` | Indique l'adresse où les données sont envoyées |
| `method` | Définit la méthode HTTP utilisée, notamment GET ou POST |
| `accept-charset` | Indique le jeu de caractères utilisé |
| `autocomplete` | Active ou désactive la complétion automatique |
| `enctype` | Définit l'encodage des données envoyées |
| `name` | Donne un nom au formulaire |
| `novalidate` | Désactive la validation native du navigateur |
| `target` | Définit où afficher la réponse |

Le support indique que la méthode par défaut est GET.

## 3. Les grandes catégories d'éléments

Le support regroupe les éléments en trois catégories : **input** (champs et boutons), **select** (listes et menus déroulants) et **textarea** (zone de texte libre).

L'attribut `name` sert à identifier les données lors de leur transmission. L'attribut `value` fournit une valeur dont le rôle dépend du type de champ.

## 4. Les types de input

| Type | Rôle |
|---|---|
| `text` | Saisie d'un texte simple |
| `password` | Saisie d'un mot de passe |
| `reset` | Réinitialise les champs |
| `submit` | Envoie le formulaire |
| `checkbox` | Permet plusieurs choix indépendants |
| `radio` | Permet un choix unique dans un groupe |

Une **checkbox** permet de cocher plusieurs options. Un **radio** permet de choisir une seule option parmi celles qui partagent le même nom.

## 5. Textarea et select

`<textarea>` permet de saisir un texte plus long. Les attributs `rows` et `cols` déterminent respectivement le nombre de lignes et la largeur exprimée en colonnes.

```html
<textarea name="message" rows="5" cols="30"></textarea>
```

`<select>` permet de créer une liste de choix. Chaque option est définie avec `<option>`.

```html
<select name="universite">
    <option value="ucad">UCAD</option>
    <option value="uvs">UVS</option>
    <option value="ugb">UGB</option>
</select>
```

Le support indique que `size` permet d'afficher plusieurs options et que `multiple` permet une sélection multiple.

## 6. Regrouper des champs

`<fieldset>` permet de regrouper des champs associés. `<legend>` donne un titre ou une légende au groupe.

```html
<fieldset>
    <legend>Informations personnelles</legend>
    <input type="text" name="nom">
    <input type="text" name="prenom">
</fieldset>
```

## 7. Les nouveaux types HTML5 présentés

Le support cite notamment `type="color"` pour choisir une couleur et `type="date"` pour sélectionner une date.

## 8. Le traitement des formulaires

Le traitement consiste à récupérer les données saisies et à les exploiter. Le support présente trois possibilités :

1. utiliser un programme côté serveur, par exemple PHP ou une passerelle CGI ;
2. utiliser un script côté client, comme JavaScript, pour réaliser des traitements simples sans interaction avec le serveur ;
3. envoyer les données par courrier électronique, avec un serveur mail.

## À retenir
- `<form>` déclare un formulaire.
- `action` indique la destination et `method` la méthode d'envoi.
- `input`, `select` et `textarea` sont les grandes catégories présentées.
- `checkbox` permet plusieurs choix ; `radio` permet un choix unique dans un groupe.
- `name` identifie les données envoyées.
- `fieldset` et `legend` regroupent les champs.
- Les données peuvent être traitées côté serveur, côté client ou envoyées par mail.

## Pièges fréquents
- Confondre `action` et `method`.
- Confondre `checkbox` et `radio`.
- Oublier l'attribut `name`.
- Croire que `textarea` et `input type="text"` sont identiques.
- Confondre le bouton `reset` et le bouton `submit`.

## Pour s'entraîner

Le quiz et le TD de ce module travaillent ces notions.

---

# Matière : Initiation à la programmation

Cette section regroupe les rappels des 2 modules de la matière.

---

# Rappel de cours : Initiation à la programmation – À la découverte de la programmation interactive (Scratch)



## Objectifs

- Installer le logiciel Scratch et reconnaître son interface
- Manipuler le langage Scratch
- Écrire des instructions élémentaires : mouvement, son, répétition, parole
- Gérer lutins, costumes, sons et arrière-plans

## 1. L'informatique créative

Ce cours est tiré du support officiel d'informatique créative de l'université de Harvard. L'informatique créative repose sur trois axes :

| Axe | Idée |
|---|---|
| Créativité | S'appuyer sur la créativité, l'imagination et les centres d'intérêt de l'apprenant pour l'aider à développer un lien personnel avec l'informatique. |
| Autonomisation | Mettre l'accent sur les compétences, les pratiques et les connaissances fondamentales dont les jeunes ont besoin pour créer les supports multimédias, dynamiques et interactifs qu'ils apprécient au quotidien. |
| Informatique | Préparer à bien plus qu'une carrière de programmeur : développer la pensée informatique, pour faire appel à ses concepts et à ses points de vue dans toutes les situations. |


## 2. Scratch, c'est quoi ?

**Scratch** est un langage de programmation libre et visuel, développé par des chercheurs du MIT. Il permet de créer facilement des animations, des histoires interactives, des jeux vidéo, des créations musicales et artistiques.

On l'installe en téléchargeant une version hors ligne depuis scratch.mit.edu/download (les fichiers sont aussi donnés dans le dossier Ressources du cours). Pour créer un nouveau projet, on clique sur **Créer** ; avec un compte Scratch, on se connecte pour sauvegarder son projet.

> ⚠️ **Attention.** Le cours dit que Scratch a été « créé en mai 2017 » : c'est erroné. Scratch 2.0 date de 2013, et Scratch 3 a remplacé Scratch 2 depuis 2019. Les notions de ce module (lutin, blocs, scripts, boucle) restent valables, mais l'interface a changé.


## 3. L'interface de Scratch

| Zone | Rôle |
|---|---|
| Palette de blocs | Les blocs de commande, rangés par catégories (mouvement, apparence, sons, événements…). On les fait glisser vers l'aire des scripts. |
| Aire des scripts | L'endroit où l'on assemble les blocs pour construire un programme. |
| Scène | L'espace où évolue le lutin ; on y voit le résultat du programme. |

Chaque objet de Scratch s'appelle un **lutin** (en anglais *sprite*). Au départ, c'est le chat. Un lutin peut avoir plusieurs **costumes**, et la scène peut avoir un **arrière-plan**.

Les blocs s'assemblent en **pile** : on les colle les uns sous les autres. On peut cliquer sur n'importe quel bloc pour lancer l'exécution de toute la pile. Pour déplacer une pile, on l'attrape par le bloc du dessus.


## 4. Pas à pas : « Pour bien commencer »

| Étape | Bloc ou action | Effet |
|---|---|---|
| 1. Lance-toi | AVANCER (catégorie Mouvement) | Le chat avance de 10 pas quand on clique sur le bloc |
| 2. Ajoute des sons | JOUER DU TAMBOUR | On l'accroche sous AVANCER et on choisit le tambour dans le menu |
| 3. Crée une danse | Un 2e AVANCER avec un signe moins devant le nombre | Le chat recule ; on ajoute un autre JOUER DU TAMBOUR |
| 4. Encore et encore | RÉPÉTER, placé sur le dessus de la pile | Sa « bouche » entoure les blocs à répéter ; on règle le nombre de fois |
| 5. Dis quelque chose | DIRE (catégorie Apparence) | Le lutin affiche un texte |
| 6. Le drapeau vert | Bloc « quand drapeau vert pressé » | Chaque clic sur le drapeau lance le script ; le bouton Stop l'arrête |
| 7. Change les couleurs | AJOUTER À L'EFFET | Modifie les couleurs du lutin |
| 8. Appuie sur une touche | Bloc « quand [espace] est pressé » | Le script se lance avec la touche choisie dans le menu |
| 9. Arrière-plan | Choisir un arrière-plan dans la bibliothèque (ex. Spotlight-stage) | Un nouveau décor apparaît sur la scène |
| 10. Ajoute un lutin | Bouton Nouveau lutin : bibliothèque, dessin, fichier ou photo (webcam) | Un nouveau personnage, déplaçable à la souris |
| 11. Découvre | Onglets Sons et Costumes | Importer un son (MP3, AIF ou WAV), changer de costume, animer en alternant les costumes |
| 12. Des conseils ! | Donner un nom au projet ; fenêtre Conseils | Exemples de scripts et explication de chaque bloc |


## 5. Notions à retenir pour programmer

**Exemple : Un script qui danse**

Voici, en texte, un programme construit avec les étapes 1 à 6 (un bloc par ligne, le retrait montre ce qui est dans la boucle). Le bloc DIRE est placé au-dessus de la pile.

```
quand drapeau vert pressé
dire « Bonjour ! »
répéter 10 fois      (nombre au choix)
   avancer de 10 pas
   jouer du tambour
   avancer de -10 pas
   jouer du tambour
```

**Commencer et finir un script.** Un script commence par un bloc de déclenchement (drapeau vert, touche pressée…). Les instructions s'exécutent dans l'ordre, de haut en bas. Le bloc RÉPÉTER permet d'éviter de recopier plusieurs fois les mêmes blocs.

**Animer un lutin.** On crée un script qui bascule entre ses costumes.

## À retenir

- Scratch est un langage de programmation libre et visuel, développé par des chercheurs du MIT.
- Trois zones : palette de blocs, aire des scripts, scène.
- Un objet s'appelle un lutin ; il peut avoir plusieurs costumes ; la scène a un arrière-plan.
- Les blocs s'assemblent en pile ; un clic sur un bloc exécute toute la pile.
- RÉPÉTER entoure les blocs à répéter ; le drapeau vert lance le script, Stop l'arrête.
- On importe des sons au format MP3, AIF ou WAV.

## Pièges fréquents

- Croire qu'un clic sur un bloc au milieu de la pile n'exécute que ce bloc : toute la pile s'exécute.
- Oublier de placer le bloc RÉPÉTER au-dessus des blocs à répéter (il doit les entourer).
- Penser que « AVANCER » ne peut aller que vers l'avant : un nombre négatif fait reculer.
- Attendre un son alors que le son de l'ordinateur est coupé.

## Pour s'entraîner

Le quiz et le TD de ce module travaillent ces notions.

---

# Rappel de cours : Initiation à la programmation – Programmer avec Scratch 2 : algorithmes, variables, tests et boucles


## Objectifs
- Comprendre le lien entre algorithme et programme
- Décomposer un problème en étapes
- Utiliser Scratch pour coder des instructions
- Comprendre les boucles dans Scratch

## 1. Coder et programmer

Coder consiste à donner à l'ordinateur des instructions qu'il doit exécuter pour produire le résultat attendu.

Un **algorithme** est une suite ordonnée et logique d'instructions permettant de résoudre un problème.

Le processus de programmation présenté dans le support peut être résumé ainsi : partir d'un problème réel, analyser le problème, définir les spécifications et l'algorithme, traduire l'algorithme en programme, exécuter le programme et observer les résultats.

## 2. Les grandes parties d'un algorithme

Le support rappelle qu'un algorithme comporte trois grandes parties : les informations nécessaires au traitement, les instructions qui réalisent le traitement et les résultats attendus.

Il faut donc savoir quelles données sont disponibles, quelles opérations effectuer et ce que le programme doit produire.

## 3. Programmer avec Scratch

Scratch permet de représenter les instructions sous forme de blocs visuels. Le programmeur assemble les blocs pour construire un script.

Chaque bloc correspond à une instruction ou à un mécanisme de contrôle. Les blocs sont placés dans un ordre logique afin de produire le comportement souhaité.

## 4. Les boucles dans Scratch

Une boucle permet de répéter un ensemble d'instructions sans devoir les recopier plusieurs fois.

Exemple de logique :

```text
Répéter 5 fois
    Avancer
    Jouer un son
Fin répétition
```

L'intérêt est de simplifier le programme et d'éviter les répétitions manuelles.

## À retenir
- Coder consiste à écrire des instructions exécutables par l'ordinateur.
- Un algorithme est une suite logique d'instructions pour résoudre un problème.
- Le processus de programmation commence par l'analyse et se poursuit par l'algorithme, le codage et l'exécution.
- Scratch permet de programmer en assemblant des blocs.
- Une boucle évite de recopier plusieurs fois les mêmes instructions.

## Pièges fréquents
- Confondre l'algorithme, qui décrit la solution, et le programme, qui la traduit dans un langage.
- Coder sans avoir analysé le problème.
- Répéter manuellement des blocs alors qu'une boucle peut être utilisée.
- Ne pas vérifier si le résultat correspond au résultat attendu.

## Pour s'entraîner

Le quiz et le TD de ce module travaillent ces notions.

---

# Matière : Introduction au web

Cette section regroupe les rappels des 6 modules de la matière.

---

# Rappel de cours : Introduction au web – Réseau informatique et Internet

<!-- Correction : matière corrigée en « Introduction au web » (la fiche était classée sous « Réseau »). -->



## Objectifs

- Comprendre ce qu'est un réseau informatique
- Décrire les types de réseaux informatiques
- Définir Internet
- Retracer l'historique d'Internet
- Décrire les applications d'Internet les plus connues

## 1. Le cours d'Introduction au web

Ce cours est une introduction générale au Web, un prélude au cours d'Introduction aux langages HTML et CSS. Il fait un survol non exhaustif des concepts, technologies, langages et outils relatifs au World Wide Web. À la fin, l'apprenant doit avoir une compréhension claire du web et de son fonctionnement, un aperçu global des métiers du web, et pouvoir décrire les étapes de la création d'un site, de son implémentation à sa mise en ligne, en passant par les noms de domaine.


## 2. Qu'est-ce qu'un réseau informatique ?

Un **réseau** est un ensemble d'éléments informatiques (ordinateur, imprimante, hub, modem…) connectés les uns aux autres pour échanger des informations.

| Type de connexion | Exemple |
|---|---|
| Connexion physique (filaire) | Prise Ethernet |
| Connexion sans fil | Ondes radio, wifi |

Deux ordinateurs reliés entre eux constituent déjà un **mini-réseau**. On parle de **réseau local** pour désigner l'installation de ces périphériques dans un espace défini (maison, entreprise…). Ce réseau local peut être connecté à un réseau externe, comme Internet, par un **routeur** ou une **box**.

Un réseau informatique permet de partager des données, des documents, des applications et des imprimantes.


## 3. Qu'est-ce qu'Internet ?

Le terme « Internet », d'origine américaine, vient du concept d'*internetting* : **interconnecter des réseaux**.

**Définition.** Internet est le réseau informatique mondial qui rend accessibles au public des services comme le courrier électronique et le World Wide Web. Ses utilisateurs sont les **internautes**. Techniquement, Internet se définit comme le réseau public mondial utilisant le protocole de communication **IP** (Internet Protocol).

| Réseau | Caractéristique |
|---|---|
| Internet | Réseau public mondial |
| Intranet | Réseau privé au sein d'une entreprise, d'une administration… |
| Extranet | Interconnexion d'intranets, pouvant emprunter Internet |

La différence tient à la **confidentialité** des communications.


## 4. Historique d'Internet

| Idée clé | Ce que dit le cours |
|---|---|
| Un réseau « indestructible » | L'US Air Force demande à un petit groupe de chercheurs de créer un réseau de communication (ARPANET) qui résiste à une attaque nucléaire. Le concept repose sur un système décentralisé : si une ou plusieurs machines sont détruites, le réseau continue à fonctionner. Réseau purement militaire à l'origine. |
| La commutation de paquets | Dans les années 60 apparaissent les réseaux qui divisent les données en paquets, avec un en-tête pour le routage. Le premier est créé par Donald Davies au Royaume-Uni. |
| ARPANET | « Advanced Research Projects Agency Network », créé par le US Department of Defense. Premier réseau à utiliser TCP/IP, créé par Robert Kahn et Vint Cerf. |
| L'ouverture | De plus en plus d'universités se connectent. Les premiers fournisseurs d'accès émergent à la fin des années 80 : tout cela avant le web ! |

> ⚠️ **Attention.** Le cours donne des dates qui se contredisent (1962, octobre 1972 pour le mot internetting, 1977 pour ARPANET). Le cours de Réseau situe ARPANET en 1969. Retiens les idées (réseau décentralisé, commutation de paquets, TCP/IP) plutôt que ces dates.


## 5. Les applications d'Internet

Internet propose plusieurs applications. Les plus populaires :

| Application | Exemple d'usage |
|---|---|
| Le Web | Consulter des pages avec un navigateur |
| La messagerie électronique | Envoyer et recevoir du courrier |
| La messagerie instantanée | Discuter en direct |
| Le partage de fichiers poste à poste (P2P) | Échanger des fichiers entre utilisateurs |
| Le transfert de fichiers (FTP) | Envoyer des fichiers vers un serveur |

> ⚠️ **Attention.** Internet a été popularisé par l'apparition du World Wide Web : le public non averti confond parfois les deux. Le Web n'est qu'une application d'Internet.


## 6. Organismes cités en référence

| Organisme | Rôle |
|---|---|
| W3C (World Wide Web Consortium) | Standards du web |
| ICANN | Organisation qui coordonne les noms de domaine |
| AfriNIC | Registre régional d'adresses IP pour l'Afrique |
| NIC Sénégal | Comité de gestion des noms de domaine .SN |

## À retenir

- Un réseau relie des éléments informatiques (filaire ou sans fil) pour échanger des informations et partager des ressources.
- Un réseau local est connecté à Internet par un routeur ou une box.
- Internet = réseau public mondial utilisant le protocole IP ; ses utilisateurs sont les internautes.
- Intranet : réseau privé ; extranet : intranets interconnectés, pouvant emprunter Internet.
- ARPANET : réseau décentralisé, commutation de paquets (Donald Davies), TCP/IP (Kahn et Cerf).
- Le Web est une application d'Internet, parmi d'autres (messagerie, messagerie instantanée, P2P, FTP).

## Pièges fréquents

- Confondre le Web et Internet.
- Confondre Internet (public) et intranet (privé).
- Attribuer TCP/IP à Tim Berners-Lee : il est de Robert Kahn et Vint Cerf (Berners-Lee a créé le Web).
- Se fier aux dates précises du cours, qui se contredisent.

## Pour s'entraîner

Le quiz et le TD de ce module travaillent ces notions.

---

# Rappel de cours : Introduction au web – Le Web et le concept client/serveur



## Objectifs
- Décrire le World Wide Web
- Comprendre son historique
- Définir un client web et un serveur web
- Expliquer les échanges entre client et serveur
- Connaître le rôle d'un serveur web comme XAMPP

## 1. Qu'est-ce que le World Wide Web ?

Le **World Wide Web**, souvent appelé Web ou Toile, est une application d'Internet. C'est un système hypertexte public qui fonctionne sur Internet et permet de consulter, avec un navigateur, des pages regroupées dans des sites web.

Les pages sont reliées entre elles par des hyperliens. Ces liens permettent de passer d'une page à une autre, ce qui explique l'image d'une toile.

## 2. Historique du Web

Le support présente le Web comme un système hypertexte reposant sur Internet. Il rappelle le rôle de Tim Berners-Lee dans le développement du Web au CERN et l'apparition des premiers outils permettant de consulter les pages. Le Web s'est développé grâce aux navigateurs et à la multiplication des pages et des sites accessibles en ligne.

## 3. Le modèle client/serveur

Le Web fonctionne selon un modèle **client/serveur**.

- Le **client web** est généralement le navigateur utilisé par l'internaute.
- Le **serveur web** est la machine ou le logiciel qui reçoit les demandes et fournit les ressources demandées.

Exemple de fonctionnement :

1. l'utilisateur saisit une adresse ou clique sur un lien ;
2. le navigateur envoie une requête au serveur ;
3. le serveur traite la demande et renvoie une réponse ;
4. le navigateur interprète les ressources reçues et affiche la page.

Le client demande une ressource ; le serveur la fournit.

## 4. Le serveur web

Un serveur web est un logiciel qui reçoit les requêtes des clients et leur renvoie les ressources web. Le support présente notamment Apache comme serveur web utilisé dans l'environnement XAMPP.

## 5. Le client web

Le client web est le logiciel utilisé pour accéder aux ressources du Web. Le navigateur envoie des requêtes, reçoit les réponses et interprète les documents HTML, CSS, JavaScript et les autres ressources nécessaires à l'affichage.

## 6. Installer un serveur web local avec XAMPP

XAMPP est un environnement permettant de mettre en place un serveur local sur son ordinateur. Le support le présente notamment avec Apache. Un serveur local permet de tester un site depuis son propre ordinateur avant sa mise en ligne.

## À retenir
- Le Web est une application d'Internet fondée sur des pages reliées par des hyperliens.
- Le navigateur joue le rôle de client web.
- Le serveur web reçoit les requêtes et renvoie les ressources.
- Le modèle client/serveur repose sur une demande et une réponse.
- XAMPP permet de disposer d'un serveur web local pour tester un site.

## Pièges fréquents
- Confondre Internet et le Web.
- Confondre le navigateur (client) et le serveur web.
- Croire que le navigateur héberge automatiquement le site.
- Confondre un serveur local de test et un site publié sur Internet.

## Pour s'entraîner

Le quiz et le TD de ce module travaillent ces notions.

---

# Rappel de cours : Introduction au web – Site web et hébergement



## Objectifs
- Définir un document HTML et une page web
- Comprendre la notion de site web
- Distinguer un site statique d'un site dynamique
- Comprendre le rôle du navigateur
- Décrire les grandes étapes de l'hébergement d'un site

## 1. Le document HTML et la page web

Un document HTML est un fichier portant généralement l'extension `.htm` ou `.html`. Il contient du texte et des balises HTML. Le navigateur lit ce document, interprète les balises et affiche la page correspondante.

## 2. Qu'est-ce qu'un site web ?

Un site web est un ensemble de pages et de ressources accessibles à travers le Web et regroupées sous une même identité ou adresse. Les pages peuvent être reliées par des liens hypertextes et contenir du texte, des images, des vidéos, des formulaires et d'autres ressources.

## 3. Le navigateur web

Le navigateur est le logiciel utilisé pour consulter les sites web. Il reçoit les documents et ressources demandés, puis interprète leur contenu afin de les afficher à l'écran.

## 4. Site statique et site dynamique

**Site statique :** il présente des pages dont le contenu est préparé à l'avance. Le serveur renvoie les fichiers demandés au navigateur. Le contenu ne change pas automatiquement selon une interaction avec une base de données ou un traitement côté serveur.

**Site dynamique :** il peut produire un contenu qui varie selon les demandes, les données ou les actions de l'utilisateur. Il peut utiliser des traitements côté serveur et des bases de données pour générer les informations envoyées au navigateur.

| Site statique | Site dynamique |
|---|---|
| Pages préparées à l'avance | Contenu pouvant être généré ou adapté |
| Fonctionnement simple | Peut nécessiter des traitements et des données |
| Contenu modifié en intervenant sur les fichiers | Contenu pouvant évoluer selon les données et les actions |

## 5. L'hébergement d'un site web

Héberger un site consiste à placer ses fichiers sur un serveur accessible sur Internet afin que les visiteurs puissent les consulter.

Le processus général consiste à préparer et tester le site, choisir un hébergeur, transférer les fichiers vers le serveur, associer le site à une adresse ou un nom de domaine et vérifier que les pages sont accessibles depuis un navigateur.

## À retenir
- Un document HTML est un fichier contenant du texte et des balises.
- Un site web regroupe plusieurs pages et ressources accessibles en ligne.
- Le navigateur interprète les documents et les affiche.
- Un site statique renvoie des pages préparées ; un site dynamique peut produire un contenu adapté aux demandes.
- L'hébergement rend les fichiers d'un site accessibles sur Internet.

## Pièges fréquents
- Confondre une page web et un site web.
- Confondre le navigateur et l'hébergeur.
- Croire qu'un site local est automatiquement accessible aux internautes.
- Confondre le transfert des fichiers vers l'hébergeur et la création du site lui-même.

## Pour s'entraîner

Le quiz et le TD de ce module travaillent ces notions.

---

# Rappel de cours : Introduction au web – Le webmastering et les autres métiers du web



## Objectifs
- Comprendre les étapes de la vie d'un site web
- Définir le webmastering
- Identifier les métiers intervenant dans un projet web
- Reconnaître les outils de création de pages
- Comprendre la mise en ligne d'un site

## 1. La vie d'un site web

Le support distingue deux grandes facettes de la vie d'un site :

- **La création :** transformer un projet en un site accessible en ligne, référencé et visité.
- **L'exploitation :** gérer le site au quotidien, suivre son évolution et mettre son contenu à jour.

La création d'un site web est une activité multidisciplinaire qui peut mobiliser plusieurs compétences.

## 2. Le webmastering

Le **webmastering** désigne les activités liées à la gestion et au suivi d'un site web. Il peut comprendre la mise à jour des contenus, le suivi du fonctionnement, la gestion des ressources et l'amélioration du site.

## 3. Les métiers du Web

La réalisation d'un site peut faire intervenir différents profils : les personnes chargées de concevoir et développer les pages, celles qui créent ou organisent les contenus, celles qui travaillent sur le graphisme et les images, celles qui administrent et maintiennent le site, et celles qui s'occupent de la visibilité et du référencement.

Un projet web peut donc demander des compétences techniques, éditoriales, graphiques et organisationnelles.

## 4. Les éditeurs HTML

Le support distingue les éditeurs simples, qui permettent d'écrire directement le code, et les éditeurs WYSIWYG (*What You See Is What You Get*), qui permettent de travailler avec une représentation visuelle du résultat.

Les éditeurs simples aident à comprendre la structure du code HTML. Les éditeurs WYSIWYG facilitent certaines opérations visuelles.

## 5. Les images et la mise en ligne

Le support évoque l'utilisation d'un éditeur d'image pour préparer les ressources graphiques du site. La mise en ligne consiste à rendre le site accessible depuis Internet, notamment en transférant les fichiers vers un serveur d'hébergement et en configurant l'accès au site.

## À retenir
- La vie d'un site comporte une phase de création et une phase d'exploitation.
- Le webmastering concerne la gestion et le suivi du site.
- Un projet web peut mobiliser plusieurs métiers et compétences.
- Un éditeur simple permet d'écrire le code ; un éditeur WYSIWYG propose une approche visuelle.
- La mise en ligne rend le site accessible sur Internet.

## Pièges fréquents
- Réduire la vie d'un site à sa seule création.
- Confondre webmastering et développement initial.
- Penser qu'un site est terminé dès que ses pages sont écrites.
- Confondre un éditeur HTML et un hébergeur.

## Pour s'entraîner

Le quiz et le TD de ce module travaillent ces notions.

---

# Rappel de cours : Introduction au web – Les langages du web


## Objectifs
- Distinguer les langages côté client et côté serveur
- Identifier les principaux langages web
- Comprendre le rôle de chaque partie dans le fonctionnement d'un site

## 1. Deux catégories de langages web

Le support classe les langages web selon l'endroit où ils s'exécutent :
- les langages **côté client** s'exécutent sur la machine de l'utilisateur ;
- les langages **côté serveur** s'exécutent sur le serveur web.

## 2. Les langages côté client

Les langages côté client constituent la partie visible de la page reçue par l'utilisateur.

| Langage | Rôle |
|---|---|
| HTML | Décrit la structure et le contenu de la page |
| CSS | Décrit la présentation de la page |
| JavaScript | Ajoute des comportements et de l'interactivité |

Le navigateur interprète ces technologies pour afficher la page et réagir aux actions de l'utilisateur.

## 3. Les langages côté serveur

Les langages côté serveur constituent la partie qui s'exécute sur le serveur. Leur traitement est généralement invisible pour le visiteur : le serveur envoie ensuite au navigateur le résultat nécessaire.

Le support cite notamment PHP, Node.js et SQL pour les requêtes et la manipulation des données. Les développeurs qui travaillent principalement sur cette partie sont appelés **développeurs Back End**.

## 4. Comment les deux côtés collaborent-ils ?

Lorsqu'un utilisateur agit sur une page, le navigateur peut envoyer une demande au serveur. Le serveur exécute les traitements nécessaires, consulte éventuellement des données, puis renvoie une réponse au client. Le navigateur affiche ensuite le résultat.

Le côté client gère l'affichage et les interactions dans le navigateur ; le côté serveur gère les traitements réalisés sur le serveur.

## À retenir
- Les langages web sont classés selon leur lieu d'exécution.
- HTML, CSS et JavaScript sont les principales technologies côté client présentées.
- PHP et Node.js sont cités comme langages ou environnements côté serveur.
- SQL sert aux requêtes sur les données.
- Le Back End désigne le développement de la partie serveur.

## Pièges fréquents
- Croire que HTML est un langage de programmation côté serveur.
- Confondre CSS et JavaScript : CSS gère la présentation, JavaScript le comportement.
- Croire que le code côté serveur est directement exécuté par le navigateur.
- Confondre le rôle de Node.js et celui de SQL.

## Pour s'entraîner

Le quiz et le TD de ce module travaillent ces notions.

---

# Rappel de cours : Introduction au web – Les noms de domaine


## Objectifs
- Définir un nom de domaine
- Comprendre son utilité et sa composition
- Identifier les extensions et sous-domaines
- Connaître les principes de réservation d'un domaine
- Comprendre la gouvernance des noms de domaine

## 1. Qu'est-ce qu'un nom de domaine ?

Un **nom de domaine** est une adresse lisible et mémorisable qui permet d'accéder à un site web. Une adresse fournie par un hébergeur gratuit peut être longue et difficile à retenir. Un nom de domaine personnalisé, comme `monsite.sn` ou `monsite.com`, est plus simple à communiquer.

## 2. À quoi sert un nom de domaine ?

Le nom de domaine permet de mémoriser plus facilement l'adresse d'un site, de lui donner une identité, de renforcer son apparence professionnelle et sa crédibilité, et de contribuer à l'identité d'une marque ou d'une entreprise.

Le support insiste sur l'intérêt de réserver le nom souhaité le plus tôt possible, car un nom déjà attribué peut ne plus être disponible.

## 3. Caractéristiques d'un nom de domaine

Le support présente les règles suivantes :
- au moins deux caractères ;
- aucun espace ;
- le tiret `-` peut servir de séparateur ;
- entre 2 et 63 caractères, sans compter l'extension.

Il est préférable de choisir un nom court, facile à écrire et à mémoriser.

## 4. Extension et sous-domaine

L'**extension** est la partie qui suit le nom, par exemple `.com`, `.net`, `.org` ou `.sn`.

Un **sous-domaine** est une subdivision d'un domaine principal. Il permet d'organiser plusieurs espaces ou services sous une même identité de domaine.

```text
www.exemple.sn
blog.exemple.sn
boutique.exemple.sn
```

Ici, `exemple.sn` est le domaine principal ; `blog` et `boutique` sont des sous-domaines.

## 5. Vérifier la disponibilité et déposer un domaine

Avant de réserver un nom, il faut vérifier qu'il est disponible auprès d'un bureau d'enregistrement ou d'un prestataire habilité. Le dépôt consiste à enregistrer le nom choisi selon les règles de l'extension concernée.

La réservation est généralement attribuée selon le principe du premier arrivé, premier servi, sous réserve des règles applicables et des éventuels droits antérieurs.

## 6. Gouvernance des noms de domaine

Les noms de domaine sont organisés à l'échelle mondiale par des organismes et des acteurs spécialisés. Le support présente notamment l'**ICANN**, organisme participant à la coordination du système mondial des noms de domaine, ainsi que les registres et bureaux d'enregistrement qui interviennent dans la gestion et la réservation des domaines.

## À retenir
- Un nom de domaine est une adresse facile à mémoriser pour accéder à un site.
- Il donne une identité et une crédibilité au site.
- Une extension comme `.sn` ou `.com` complète le nom.
- Un sous-domaine permet de créer un espace distinct sous un domaine principal.
- Il faut vérifier la disponibilité avant de déposer un nom.
- La gouvernance des noms de domaine implique des organismes et des acteurs spécialisés.

## Pièges fréquents
- Confondre une URL complète et un nom de domaine : une URL peut aussi contenir un protocole, un chemin et un nom de fichier.
- Confondre une extension et un sous-domaine.
- Penser qu'un nom de domaine est automatiquement inclus dans l'hébergement.
- Oublier de vérifier la disponibilité avant de choisir définitivement un nom.

## Pour s'entraîner

Le quiz et le TD de ce module travaillent ces notions.

---

# Matière : JavaScript

Cette section regroupe les rappels des 3 modules de la matière.

---

# Rappel de cours : JavaScript – Le langage JavaScript



## Objectifs

- Situer JavaScript dans la triade HTML, CSS, JavaScript
- Insérer du JavaScript dans une page web de trois façons
- Déclarer et utiliser des variables, des chaînes et des nombres
- Comprendre la portée des variables
- Utiliser les conditions (if, switch) et les boucles (while, do/while, for)

## 1. Généralités

**JavaScript** (JS) est le langage de programmation du Web. La majorité des sites web modernes l'utilisent, et tous les navigateurs modernes (ordinateurs, consoles, tablettes, téléphones) le comprennent et l'interprètent.

| Langage | Il spécifie… |
|---|---|
| HTML | le contenu des pages web |
| CSS | la présentation des pages web |
| JavaScript | le comportement des pages web |

À l'origine, JavaScript était un langage côté client, standardisé par l'ECMA sous le nom **ECMAScript**. Depuis 2009, son usage a beaucoup évolué, côté client comme côté serveur (avec l'engouement autour de Node.js). Une nouvelle version, l'ECMAScript 2015 (ES6), a été ratifiée en juin 2015. À la rédaction du cours, ES5 était la version la mieux supportée par la plupart des navigateurs.

C'est un langage de **script**, **orienté objet**, **interprété par le navigateur**. Un script est, par opposition à un langage compilé, un langage qui s'interprète : ici, l'interprète est le navigateur du visiteur (le client).

> ⚠️ **Attention.** JavaScript est différent du langage de programmation Java.


## 2. Débuter : insérer du JavaScript dans une page

Pour débuter, il suffit d'un éditeur de texte (le Bloc-notes suffit ; le cours utilise Visual Studio Code, qui offre la coloration syntaxique) et d'un navigateur. Il y a **trois méthodes** pour insérer du JavaScript dans une page web.

**Exemple : Méthode 1 : directement dans une balise (gestionnaire d'événements)**

La propriété porte le nom de l'événement qui déclenche le script (ici onclick) et contient le script à exécuter. Le # évite de changer de page.

```javascript
<a href="#" onclick="alert('Bonjour !');">lien</a>
```

**Exemple : Méthode 2 : entre les balises <script> et </script>**

On les place dans l'en-tête (head) ou dans le corps (body). On précise le type du script.

```javascript
<head>
<title>Document</title>
<script type="text/javascript">
  /* votre code JavaScript se trouve ici : pratique pour plusieurs lignes */
</script>
</head>
```

**Exemple : Méthode 3 : dans un fichier externe**

Comme pour le CSS : le fichier a l'extension .js et on l'indique avec la propriété src (comme pour les images).

```javascript
<head>
<title>Document</title>
<script type="text/javascript" src="script.js"></script>
</head>
```


## 3. Valeurs et variables

Un programme manipule des **valeurs** (le nombre 3.14, le texte « Hello World »). Ce qu'un langage peut représenter s'appelle ses **types**. Pour conserver une valeur, le programme l'attribue à une **variable**, un nom symbolique pour une valeur. JavaScript sépare les instructions par un point-virgule (`;`), qu'on peut généralement omettre si les instructions sont sur des lignes distinctes.

**Règles pour le nom d'une variable** : il peut contenir les lettres de l'alphabet (majuscules et minuscules), les chiffres et le underscore, mais **ne doit pas commencer par un chiffre**. Les mots-clés du langage sont interdits (« break », « case », « continue », « delete », « new »…). JavaScript est **sensible à la casse** : `nom`, `Nom` et `NOM` sont trois variables différentes.

**Exemple : Déclarer et affecter**

On déclare avec var (jusqu'à ES5), puis on modifie la valeur avec le symbole d'affectation =.

```javascript
var annee;
var message;
annee = 2006;
message = "Bonjour, visiteur";
```

**ES6** ajoute `let` et `const`. `const` déclare une variable à assignation unique, dont la portée est le bloc.

> ⚠️ **Attention.** Le cours donne une liste de « mots interdits » où figurent char, double, final, long, public et super. Certains ne sont plus réservés dans le JavaScript récent : retiens surtout qu'on évite les mots-clés du langage.


## 4. Les chaînes de caractères

Une chaîne est une suite de caractères ordonnée, délimitée par des guillemets (`"`) ou des apostrophes (`'`). **Concaténer**, c'est mettre bout à bout plusieurs chaînes avec l'opérateur `+`.

**Exemple : Afficher « Vous avez 18 ans »**

Trois morceaux : « Vous avez », la variable age, « ans ». Attention aux espaces après « avez » et avant « ans ».

```javascript
var age = 18;
alert("Vous avez " + age + " ans");
```


## 5. Les nombres

Les nombres s'écrivent sans guillemets. On distingue les entiers (valeurs exactes) et les nombres à virgule, où l'on utilise un **point** comme séparateur (`1.234`).

| Opérateur | Rôle | Exemple |
|---|---|---|
| + | addition | 52 + 19 = 71 |
| - | soustraction | 52 - 19 = 33 |
| * | multiplication | 5 * 19 = 95 |
| / | division | 5 / 3 = 1,666… |
| % | modulo : reste de la division de a par b | 52 % 19 = 14 (car 52 = 19×2 + 14) |
| +=  -=  *=  /=  %= | raccourcis : resultat += X équivaut à resultat = resultat + X |  |
| ++  -- | incrémenter, décrémenter de 1 | compteur++ |

Pour convertir une chaîne en nombre : `parseInt(chaine)` (entier) et `parseFloat(chaine)` (décimal). Si la chaîne n'est pas un nombre, la conversion échoue et donne **NaN** (Not a Number).


## 6. La portée des variables

La **portée** d'une variable est la région du code où elle est définie. Une **variable globale** est définie partout. Une **variable locale** (déclarée dans une fonction, ou paramètre de fonction) n'existe que dans le corps de la fonction. Une variable locale est prioritaire sur une globale de même nom : elle la **masque**.

**Exemple : Masquage**

La fonction retourne la variable locale, pas la globale.

```javascript
var scope = "global";
function checkscope() {
  var scope = "local";
  return scope;
}
checkscope()   // => "local"
```


## 7. Les conditions

Par défaut, l'interpréteur exécute les instructions dans l'ordre. Les **conditions** (if, switch) font exécuter ou ignorer des instructions selon la valeur d'une expression.

**Exemple : if, else, else if**

if (!username) est vrai quand username vaut null, undefined, false, 0, "" ou NaN.

```javascript
if (n == 1) {
  console.log("Vous avez 1 nouveau message.");
} else if (n == 2) {
  console.log("Vous avez 2 nouveaux messages.");
} else {
  console.log("Vous avez " + n + " nouveaux messages.");
}
```

**Exemple : switch**

Quand toutes les branches dépendent de la valeur d'une même expression. S'il n'y a ni case correspondant ni bloc default, le switch ignore complètement le bloc de code.

```javascript
switch (typeof x) {
  case 'number': return x.toString(16);
  case 'string': return '"' + x + '"';
  default: return String(x);
}
```


## 8. Les boucles

Les boucles répètent des instructions. JavaScript a quatre instructions en boucle : `while`, `do/while`, `for` et `for/in`.

| Boucle | Particularité |
|---|---|
| while | Teste l'expression avant chaque tour : le corps peut ne jamais s'exécuter. while (true) fait une boucle infinie. |
| do/while | Teste l'expression en bas de la boucle : le corps est exécuté au moins une fois. |
| for | Regroupe initialisation, test et incrémentation sur une seule ligne. |
| for/in | Parcourt les propriétés d'un objet. |

**Exemple : Afficher les nombres de 0 à 9**

Les deux boucles sont équivalentes : la boucle for regroupe l'initialisation, le test et l'incrémentation.

```javascript
var count = 0;
while (count < 10) {
  console.log(count);
  count++;
}

for (var count = 0; count < 10; count++) {
  console.log(count);
}
```

**Exemple : for/in**

La boucle s'exécute une fois pour chaque propriété de l'objet.

```javascript
var person = {fname:"John", lname:"Doe", age:25};
var text = "";
var x;
for (x in person) {
  text += person[x] + " ";
}
// text vaut : John Doe 25
```

> ⚠️ **Attention.** Dans une boucle while, une variable doit évoluer à chaque tour. Sinon la condition reste vraie et la boucle ne se termine jamais. L'exemple du cours pour do/while contient une accolade manquante : retiens simplement sa syntaxe do { … } while (expression);

## À retenir

- JavaScript spécifie le comportement des pages (HTML : contenu, CSS : présentation). Il est interprété par le navigateur et ne se confond pas avec Java.
- Trois méthodes d'insertion : gestionnaire d'événements, balise <script>, fichier externe .js (propriété src).
- Le nom d'une variable ne commence pas par un chiffre ; JavaScript est sensible à la casse.
- Concaténer : mettre des chaînes bout à bout avec +. % donne le reste de la division.
- parseInt et parseFloat convertissent ; NaN signale une conversion impossible.
- Une variable locale masque une globale de même nom.
- do/while exécute le corps au moins une fois ; for regroupe initialisation, test et incrémentation.

## Pièges fréquents

- Confondre JavaScript et Java.
- Écrire des guillemets autour d'un nombre : il devient une chaîne.
- Oublier de modifier la variable dans une boucle while : boucle infinie.
- Croire que nom, Nom et NOM désignent la même variable.
- Oublier les espaces autour des morceaux lors d'une concaténation.
- Oublier le cas par défaut dans un switch : si rien ne correspond, tout est ignoré.

## Pour s'entraîner

Le quiz et le TD de ce module travaillent ces notions.

---

# Rappel de cours : JavaScript – Les objets, les tableaux et les fonctions



## Objectifs
- Définir un objet JavaScript
- Créer et manipuler les propriétés d'un objet
- Comprendre les tableaux
- Définir et appeler une fonction
- Comprendre les paramètres et la valeur de retour

## 1. Les objets en JavaScript

Un **objet** est une valeur composite qui regroupe plusieurs informations sous forme de propriétés. Chaque propriété possède un nom et une valeur.

```javascript
let etudiant = {
    prenom: "Aïcha",
    age: 20,
    filiere: "Informatique"
};
```

Ici, `etudiant` est le nom de la variable ; `prenom`, `age` et `filiere` sont les propriétés ; les valeurs associées sont `"Aïcha"`, `20` et `"Informatique"`.

## 2. Accéder aux propriétés d'un objet

On peut accéder à une propriété de deux manières :

```javascript
etudiant.prenom
etudiant["age"]
```

La première utilise la notation avec un point. La seconde utilise le nom de la propriété entre crochets. On peut aussi modifier une propriété :

```javascript
etudiant.age = 21;
```

Le support rappelle que les objets JavaScript peuvent hériter de propriétés d'un autre objet appelé **prototype**. Cet héritage prototypique est une caractéristique importante du langage.

## 3. Les tableaux

Un **tableau** permet de stocker plusieurs valeurs dans une même variable, dans un ordre déterminé.

```javascript
let notes = [12, 15, 17, 10];
```

Les éléments sont repérés par leur indice. Dans les tableaux JavaScript, le premier élément est à l'indice 0.

```javascript
notes[0] // 12
notes[1] // 15
```

On peut modifier une valeur avec son indice. La propriété `length` permet d'obtenir le nombre d'éléments du tableau.

```javascript
notes[2] = 18;
notes.length
```

## 4. Parcourir un tableau

On peut parcourir les éléments d'un tableau avec une boucle :

```javascript
for (let i = 0; i < notes.length; i++) {
    console.log(notes[i]);
}
```

La variable `i` représente l'indice de l'élément courant. La boucle s'arrête lorsque `i` atteint la longueur du tableau.

## 5. Les fonctions

Une **fonction** est un bloc de code conçu pour effectuer une tâche. Elle peut recevoir des paramètres et retourner un résultat.

```javascript
function addition(a, b) {
    return a + b;
}

let resultat = addition(3, 5);
```

- `addition` est le nom de la fonction ;
- `a` et `b` sont les paramètres ;
- `3` et `5` sont les arguments transmis lors de l'appel ;
- `return` renvoie le résultat ;
- `resultat` reçoit la valeur retournée.

## 6. Pourquoi utiliser les fonctions ?

Les fonctions permettent de réutiliser un même traitement, d'éviter de répéter le même code, de découper un programme en parties plus simples et de faciliter la lecture et la maintenance.

Une fonction peut être appelée plusieurs fois avec des arguments différents.

## 7. Méthodes et propriétés

Dans un objet, une propriété peut contenir une valeur simple ou une fonction. Lorsqu'une fonction est associée à un objet, elle est appelée une **méthode**.

```javascript
let personne = {
    prenom: "Aïcha",
    saluer: function () {
        return "Bonjour";
    }
};

personne.saluer();
```

## À retenir
- Un objet regroupe des propriétés nommées.
- On accède à une propriété avec le point ou les crochets.
- Un tableau contient plusieurs valeurs ordonnées et ses indices commencent à 0.
- `length` donne le nombre d'éléments d'un tableau.
- Une fonction regroupe des instructions réutilisables.
- Les paramètres sont déclarés dans la fonction ; les arguments sont fournis lors de l'appel.
- `return` renvoie le résultat d'une fonction.
- Une fonction associée à un objet est une méthode.

## Pièges fréquents
- Oublier que le premier indice d'un tableau JavaScript est 0.
- Confondre `length` avec le dernier indice.
- Confondre une propriété et une méthode.
- Oublier de retourner le résultat avec `return`.
- Confondre paramètres et arguments.

## Pour s'entraîner

Le quiz et le TD de ce module travaillent ces notions.

---

# Rappel de cours : JavaScript – JavaScript et les navigateurs : DOM, CSS et événements



## Objectifs
- Comprendre JavaScript côté client
- Identifier le rôle de l'objet `Window`
- Utiliser les objets du navigateur
- Comprendre le document HTML comme objet manipulable
- Connaître les événements et les mécanismes de temporisation présentés

## 1. JavaScript côté client

JavaScript côté client s'exécute dans le navigateur web. Il permet de rendre une page interactive et de modifier son comportement après son chargement.

Certaines pages présentent des informations statiques. D'autres fonctionnent comme des applications : elles peuvent charger de nouvelles informations, réagir aux actions de l'utilisateur et conserver certaines données localement.

## 2. L'objet Window

L'objet **`Window`** est le point d'entrée principal des fonctionnalités JavaScript côté client. Il représente la fenêtre du navigateur ou un cadre.

### La propriété location

`location` représente l'adresse actuellement affichée et permet de naviguer vers une autre URL.

```javascript
window.location = "https://www.example.com";
```

Cette instruction demande au navigateur de charger une nouvelle adresse.

### La méthode alert()

`alert()` affiche une boîte de dialogue contenant un message.

```javascript
window.alert("Bonjour !");
```

### La méthode setTimeout()

`setTimeout()` permet de programmer l'exécution d'une fonction après un délai exprimé en millisecondes.

```javascript
setTimeout(function () {
    alert("Bonjour");
}, 2000);
```

Dans cet exemple, le message apparaît après deux secondes.

## 3. Le document et le DOM

Le navigateur représente le document HTML sous une structure d'objets manipulable par JavaScript : le **Document Object Model (DOM)**.

Cette représentation permet au script d'accéder aux éléments HTML et de modifier le contenu ou certaines propriétés de la page. L'objet `document` représente le document chargé dans la fenêtre du navigateur.

## 4. Les événements

Un événement correspond à une action ou à une situation détectée par le navigateur : clic, chargement, saisie ou autre interaction.

JavaScript peut réagir à ces événements en exécutant une fonction. Cela permet de rendre une page interactive.

```javascript
element.onclick = function () {
    alert("Vous avez cliqué !");
};
```

La fonction est exécutée lorsque l'événement de clic se produit sur l'élément concerné.

## 5. Le navigateur comme environnement d'exécution

Le navigateur fournit un ensemble d'objets et de fonctionnalités que JavaScript peut utiliser pour interagir avec la page et son environnement.

Il faut distinguer :
- le langage JavaScript, qui exécute les instructions ;
- le navigateur, qui fournit l'environnement et les API ;
- le DOM, qui représente le document HTML sous une forme manipulable.

## À retenir
- JavaScript côté client s'exécute dans le navigateur.
- `Window` représente la fenêtre ou le cadre du navigateur.
- `window.location` permet de changer d'adresse.
- `alert()` affiche un message.
- `setTimeout()` programme l'exécution d'une fonction après un délai.
- `document` représente la page HTML chargée.
- Le DOM permet à JavaScript d'accéder aux éléments de la page.
- Les événements permettent de réagir aux actions de l'utilisateur.

## Pièges fréquents
- Confondre JavaScript et le navigateur : le navigateur fournit l'environnement d'exécution.
- Confondre `window` et `document`.
- Oublier que le délai de `setTimeout` est exprimé en millisecondes.
- Penser qu'un événement exécute automatiquement une fonction sans gestionnaire associé.

## Pour s'entraîner

Le quiz et le TD de ce module travaillent ces notions.

---

# Matière : Réseau

Cette section regroupe les rappels des 5 modules de la matière.

---

# Rappel de cours : Réseau – Présentation des réseaux : connexion à Internet

<!-- Correction : matière corrigée en « Réseau » (la fiche était classée sous « Intro au Web »). -->



## Objectifs

- Connaître la connexion physique qui relie un ordinateur à Internet
- Identifier les principaux composants d'un ordinateur
- Décrire le rôle de la carte réseau et du modem
- Expliquer ce que sont TCP/IP et un protocole
- Utiliser la commande ping pour tester une connexion

## 1. Éléments requis pour une connexion à Internet

Internet est le plus important réseau de données au monde : une multitude de réseaux de tailles variées, reliés entre eux. Les ordinateurs personnels (PC) en sont les sources et les destinations d'information. Une connexion à Internet comprend **trois éléments**.

| Élément | Rôle |
|---|---|
| Connexion physique | Relie une carte d'interface du PC (modem ou carte réseau) à un réseau. Elle assure le transfert des signaux entre les PC d'un réseau local (LAN) et les équipements distants du réseau Internet. |
| Connexion logique | Utilise des normes appelées **protocoles** : ensemble formel de règles et de conventions régissant la communication entre unités réseau. Les protocoles TCP/IP sont les plus utilisés ; ils forment un ensemble qui assure la transmission des données. |
| Applications | Programmes qui interprètent les données et les affichent de façon compréhensible, en utilisant les protocoles pour envoyer et recevoir des données. |

Pour afficher du code HTML sous forme de page web, il faut un **navigateur** (Internet Explorer, Netscape…). Le protocole **FTP** (File Transfer Protocol) permet de télécharger des fichiers et des programmes depuis Internet. Les navigateurs peuvent utiliser des modules d'extension pour afficher des films ou des animations Flash.


## 2. Notions de base sur les PC

Les ordinateurs sont des éléments importants d'un réseau, et de nombreux équipements réseau sont des ordinateurs à usage déterminé, contenant des composants identiques à ceux d'un PC. On peut considérer les composants internes d'un PC comme un réseau d'équipements tous reliés au **bus** système.

| Composant | Définition |
|---|---|
| Processeur | Unité de contrôle et de calcul : interprète et exécute les instructions, effectue les opérations logiques et mathématiques. |
| Microprocesseur | Processeur de très petite taille, sur une puce de silicium. |
| Carte mère | Principale carte de circuits imprimés : contient le bus, le microprocesseur et les circuits de contrôle des périphériques. |
| Bus | Ensemble de lignes électriques sur la carte mère, qui transfèrent données et signaux de synchronisation entre les éléments de l'ordinateur. |
| Mémoire vive (RAM) | Mémoire en lecture/écriture ; elle perd toutes ses données si l'ordinateur est mis hors tension. |
| Mémoire morte (ROM) | Données préenregistrées, accessibles uniquement en lecture et impossibles à supprimer. |
| Unité centrale | Partie principale du PC : châssis, microprocesseur, mémoire centrale, bus et ports (clavier, moniteur et périphériques externes n'en font pas partie). |
| Emplacement d'extension | Fente de la carte mère pour insérer une carte : PCI (connexion rapide pour cartes réseau, modems internes, cartes vidéo) ou AGP (graphique). |
| Fond de panier | Carte offrant des circuits et connecteurs pour des cartes supplémentaires ; dans un ordinateur, souvent synonyme de carte mère. |
| Carte réseau | Carte d'extension qui connecte l'ordinateur à un réseau. |
| Disque dur | Dispositif de stockage à plateaux magnétisés. |

| Port | À retenir |
|---|---|
| Port série | Ne transmet qu'un seul bit à la fois |
| Port parallèle | Transfère plusieurs bits à la fois ; sert à connecter des imprimantes |
| Port USB | Connecte facilement et rapidement une souris ou une imprimante |
| Firewire | Interface série à haut débit, pour des données en temps réel |
| Port souris | Connecte une souris |


## 3. La carte réseau

Une carte réseau, aussi appelée adaptateur réseau, est nécessaire à l'ordinateur pour envoyer des informations au réseau et en recevoir. Dans un ordinateur de bureau, c'est une carte de circuits imprimés insérée dans un emplacement de la carte mère. Dans un portable, elle est généralement intégrée, ou prend la forme d'une **carte PCMCIA** (taille d'une carte de crédit). Tout équipement d'un réseau doit en avoir une.

La carte communique avec le **réseau** via une connexion **série**, et avec l'**ordinateur** par son **bus interne**. Pour dialoguer avec le système d'exploitation, elle utilise une demande d'interruption (IRQ), une adresse d'entrée/sortie (E/S) et de l'espace en mémoire haute.

Une valeur d'**IRQ** (Interrupt Request) désigne une adresse utilisée par un périphérique pour interrompre le processeur et lui envoyer des signaux. Exemple du cours : quand une imprimante termine un travail, elle envoie un signal d'interruption. Il faut une **valeur d'IRQ unique** par périphérique, pour éviter la confusion.

| Critère de choix d'une carte réseau | Exemples |
|---|---|
| Protocole | Ethernet, Token Ring, FDDI |
| Type de média | Câble à paires torsadées, câble coaxial, fibre optique |
| Type de bus système | PCI, ISA |


## 4. Le modem et l'installation des cartes

Le **modem** (modulateur-démodulateur) est l'équipement nécessaire pour relier l'ordinateur à une ligne téléphonique. Il **convertit les signaux numériques** des données de l'ordinateur en **signaux analogiques** compatibles avec une ligne téléphonique standard ; le modem de l'ordinateur récepteur les démodule, c'est-à-dire les retransforme en données numériques. Il peut être interne ou externe.

Une carte réseau doit être installée quand : un PC n'en a pas encore, quand elle est endommagée, pour passer de 10 Mbits/s à 10/100/1000 Mbits/s, pour installer un autre type de carte (sans fil par exemple), ou pour ajouter une carte de secours. Ces opérations peuvent demander de connaître la configuration de l'adaptateur, de disposer d'outils de diagnostic et de savoir résoudre des conflits entre ressources matérielles.


## 5. TCP/IP

**TCP/IP** (Transmission Control Protocol / Internet Protocol) désigne un ensemble de protocoles et de règles mis au point pour permettre aux ordinateurs de partager les ressources d'un réseau. On le configure avec les outils du système d'exploitation ; le processus diffère très peu entre Windows, Macintosh et Linux.


## 6. Tester une connexion avec la commande ping

La commande **ping** vérifie l'existence d'une adresse IP et son accessibilité. Elle fonctionne sur le modèle du sonar et tire son nom du bruit émis par cet appareil. Elle envoie des **datagrammes ICMP** (Internet Control Message Protocol), des messages de demande d'écho, à une destination. Chaque paquet envoyé équivaut à une demande de réponse. La réponse indique le **taux de réussite** et le **temps de parcours aller-retour**.

| Commande | Ce qu'elle teste |
|---|---|
| ping 127.0.0.1 | La boucle locale interne : vérifie la configuration réseau TCP/IP de la machine |
| ping adresse IP d'un hôte | La configuration TCP/IP de cet hôte et la connectivité avec lui |
| ping adresse IP de la passerelle par défaut | Que le routeur qui relie le réseau local aux autres réseaux est accessible |
| ping adresse IP d'un hôte distant | La connectivité avec un hôte distant |


## 7. Travaux pratiques associés

Les travaux pratiques du cours portent sur : le matériel de l'ordinateur (1.1.2), la configuration des paramètres TCP/IP (1.1.6), l'utilisation de ping et tracert (1.1.7) et la démarche élémentaire de dépannage d'un PC ou d'un réseau (1.1.9).

> ⚠️ **Attention.** Ce cours date de 2018 mais s'appuie sur du matériel plus ancien : disquettes, cédéroms, bus ISA, Token Ring, FDDI, Netscape, Flash. Les concepts restent valables, le matériel a évolué.

## À retenir

- Une connexion à Internet = connexion physique + connexion logique (protocoles) + applications.
- Un protocole est un ensemble formel de règles régissant la communication entre unités réseau ; TCP/IP est le plus utilisé.
- La carte réseau relie l'ordinateur au réseau : série côté réseau, bus interne côté ordinateur.
- Le modem convertit les signaux numériques en signaux analogiques, et inversement.
- RAM : perd ses données hors tension. ROM : lecture seule.
- ping 127.0.0.1 teste la boucle locale ; ping vers la passerelle teste le routeur ; ping utilise des datagrammes ICMP.

## Pièges fréquents

- Confondre la RAM (volatile) et la ROM (lecture seule).
- Confondre port série (un bit à la fois) et port parallèle (plusieurs bits).
- Penser que ping teste Internet : ping 127.0.0.1 teste seulement la machine elle-même.
- Attribuer la même valeur d'IRQ à deux périphériques : elle doit être unique.
- Oublier que le modem convertit numérique ↔ analogique.

## Pour s'entraîner

Le quiz et le TD de ce module travaillent ces notions.

---

# Rappel de cours : Réseau – Aspects mathématiques des réseaux : binaire, hexadécimal, adresses IP



## Objectifs
- Comprendre la représentation binaire des données
- Distinguer bit et octet
- Convertir un nombre décimal en binaire et inversement
- Reconnaître le système hexadécimal
- Comprendre les adresses IP et les masques de réseau

## 1. La représentation binaire

Les ordinateurs utilisent des composants électroniques qui peuvent prendre deux états :
- état activé : représenté par `1` ;
- état désactivé : représenté par `0`.

Ces deux valeurs constituent le système **binaire**, utilisé pour représenter et traiter les données informatiques. Un chiffre binaire est appelé **bit**.

## 2. Bits et octets

Un bit est la plus petite unité d'information binaire. Un groupe de huit bits forme un **octet**.

Exemple : `10110010` contient huit bits et représente donc un octet.

## 3. Le système décimal

Le système décimal utilise dix chiffres, de 0 à 9. La position de chaque chiffre correspond à une puissance de 10.

\[
352 = 3 \times 100 + 5 \times 10 + 2 \times 1
\]

## 4. Le système binaire

Le système binaire utilise uniquement les chiffres 0 et 1. Chaque position correspond à une puissance de 2.

Pour un octet, les poids des positions sont :

| Position | 7 | 6 | 5 | 4 | 3 | 2 | 1 | 0 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| Poids | 128 | 64 | 32 | 16 | 8 | 4 | 2 | 1 |

Pour convertir un nombre binaire en décimal, on additionne les poids des positions contenant 1.

Exemple :

```text
00001010
```

On additionne 8 et 2 : \(8 + 2 = 10\). Donc `00001010` en binaire vaut 10 en décimal.

## 5. Convertir un nombre décimal en binaire

Pour convertir un entier décimal en binaire, on effectue des divisions successives par 2 et on note les restes. On lit ensuite les restes de bas en haut.

Exemple avec 13 :

| Division | Quotient | Reste |
|---|---:|---:|
| 13 ÷ 2 | 6 | 1 |
| 6 ÷ 2 | 3 | 0 |
| 3 ÷ 2 | 1 | 1 |
| 1 ÷ 2 | 0 | 1 |

On obtient `1101`. Sur 8 bits, on complète avec des zéros à gauche : `00001101`.

## 6. Les adresses IP et les quatre octets

Le support présente les adresses IP sur 32 bits, répartis en quatre groupes de huit bits. Chaque groupe est converti en nombre décimal et les quatre valeurs sont séparées par des points.

```text
11000000.10101000.00000001.00000001
```

Chaque groupe de huit bits correspond à un octet.

## 7. Le système hexadécimal

Le système hexadécimal utilise seize symboles : `0, 1, 2, 3, 4, 5, 6, 7, 8, 9, A, B, C, D, E, F`. Les lettres représentent les valeurs de 10 à 15. Ce système permet d'écrire plus brièvement certaines valeurs binaires.

## 8. La logique booléenne et les masques de réseau

La logique booléenne manipule deux valeurs : VRAI et FAUX, que l'on peut représenter par 1 et 0.

Le support aborde aussi les adresses IP et les masques de réseau. Le masque sert à distinguer la partie réseau et la partie hôte d'une adresse IP. La représentation binaire permet de comprendre le rôle des bits du masque et leur relation avec l'adresse IP.

## À retenir
- Un bit représente une valeur binaire : 0 ou 1.
- Un octet contient 8 bits.
- Le système décimal utilise les puissances de 10 ; le système binaire utilise les puissances de 2.
- Pour convertir du binaire en décimal, on additionne les poids des bits à 1.
- Pour convertir du décimal en binaire, on peut utiliser les divisions successives par 2.
- Une adresse IPv4 est représentée sur 32 bits, soit quatre octets.
- L'hexadécimal utilise seize symboles, de 0 à F.
- Le masque de réseau sert à distinguer la partie réseau et la partie hôte.

## Pièges fréquents
- Confondre bit et octet.
- Lire les restes de division dans le mauvais sens.
- Oublier les poids des positions binaires.
- Oublier qu'une adresse IPv4 est formée de quatre octets.
- Confondre la valeur d'une adresse IP et le rôle du masque de réseau.

## Pour s'entraîner

Le quiz et le TD de ce module travaillent ces notions.

---

# Rappel de cours : Réseau – Notions de base sur les réseaux : LAN, WAN, bande passante, modèles OSI et TCP/IP



## Objectifs
- Situer les principales étapes de l'histoire des réseaux
- Comprendre la notion de bande passante
- Identifier les modèles de réseau présentés dans le support

## 1. Historique des réseaux

Le support retrace plusieurs étapes importantes de l'évolution des communications et des réseaux informatiques.

Parmi les repères cités :
- les premières communications à distance utilisaient des messagers, des signaux ou le télégraphe ;
- le téléphone et la radio ont ensuite développé les communications à distance ;
- l'invention du transistor et des circuits intégrés a favorisé l'évolution de l'informatique ;
- les travaux sur la commutation de paquets ont contribué à la conception des réseaux ;
- ARPANET a été établi en 1969 dans plusieurs universités ;
- le courrier électronique s'est développé dans les années 1970 ;
- TCP/IP est devenu le protocole de communication fondamental d'Internet en 1983 selon la chronologie du support ;
- DNS apparaît dans les années 1980 ;
- le Web se développe au début des années 1990.

Ces repères montrent que les réseaux modernes sont le résultat d'une évolution progressive des technologies de communication.

## 2. La bande passante

La bande passante est une notion importante pour décrire la capacité d'un réseau à transporter des données. Elle est généralement exprimée en bits par seconde, avec des multiples comme Kbit/s, Mbit/s ou Gbit/s.

Il faut distinguer la capacité théorique d'une liaison et le débit réellement observé, qui dépend des conditions de transmission et de l'utilisation du réseau.

## 3. Les modèles de réseau

Le support annonce l'étude de la terminologie et des modèles de réseau. Ces modèles permettent de décrire les fonctions nécessaires à la communication et d'organiser les différentes opérations réseau. Ils servent de repères pour comprendre comment les données circulent entre les équipements et comment les fonctions de communication sont réparties.

## À retenir
- Les réseaux informatiques sont issus d'une longue évolution des moyens de communication.
- ARPANET est un repère important dans l'histoire des réseaux.
- TCP/IP devient un élément central de la communication sur Internet.
- La bande passante exprime une capacité de transmission et se mesure en bits par seconde.
- Les modèles de réseau servent à organiser et à décrire les fonctions de communication.

## Pièges fréquents
- Confondre bande passante et quantité totale de données stockées.
- Confondre bit par seconde et octet.
- Apprendre uniquement les dates sans comprendre les évolutions techniques associées.

## Pour s'entraîner

Le quiz et le TD de ce module travaillent ces notions.

---

# Rappel de cours : Réseau – Les médias réseau : cuivre, fibre optique, sans fil et Packet Tracer


## Objectifs
- Identifier les catégories de médias réseau
- Comprendre les principes physiques de la transmission
- Distinguer les conducteurs, isolants et semi-conducteurs
- Comprendre les notions de tension et de courant présentées dans le support

## 1. Les catégories de médias

Le support distingue trois grandes catégories de médias réseau : les médias de cuivre, les médias optiques et les médias sans fil. Chaque catégorie transporte les signaux selon un principe physique différent.

## 2. Les médias de cuivre

Les câbles en cuivre transportent les signaux sous forme électrique. Leur fonctionnement dépend des propriétés des matériaux conducteurs et des phénomènes électriques. Le support présente des notions de base sur la matière, les électrons et le courant afin d'expliquer le transport des signaux.

## 3. Conducteurs, isolants et semi-conducteurs

Les matériaux ne laissent pas tous circuler les électrons de la même manière.

| Type de matériau | Comportement |
|---|---|
| Isolant | Les électrons circulent difficilement |
| Conducteur | Les électrons circulent facilement |
| Semi-conducteur | Le flux d'électrons peut être contrôlé |

Le support cite notamment le plastique, le caoutchouc, l'air, le papier, le bois sec et le verre comme isolants ; le cuivre, l'argent et l'or comme conducteurs ; le silicium et le germanium comme semi-conducteurs.

## 4. Tension et courant

Une source de tension, comme une batterie, peut provoquer le déplacement des électrons dans un conducteur. Ce déplacement constitue un courant électrique.

Le support présente les notions suivantes :
- **tension :** grandeur associée à la différence électrique qui provoque le déplacement des charges ;
- **courant :** flux de charges électriques ;
- **résistance :** opposition au passage du courant dans un circuit.

Le courant est mesuré en ampères, dont le symbole est A.

## 5. Les médias optiques et sans fil

Les médias optiques transportent les données à l'aide de signaux lumineux dans une fibre. Les médias sans fil utilisent des ondes radio et des équipements comme les points d'accès. Ces médias constituent des alternatives au transport électrique dans les câbles en cuivre.

## À retenir
- Les médias réseau sont classés en cuivre, optiques et sans fil.
- Les câbles en cuivre transportent des signaux électriques.
- Les conducteurs laissent circuler facilement les électrons ; les isolants les laissent difficilement circuler.
- Les semi-conducteurs permettent de contrôler le flux d'électrons.
- La tension provoque le déplacement des charges ; le courant correspond à leur flux.
- Les médias optiques utilisent la lumière et les médias sans fil les ondes radio.

## Pièges fréquents
- Confondre tension et courant.
- Croire que tous les matériaux conduisent l'électricité de la même manière.
- Confondre les médias optiques et les médias de cuivre.
- Oublier qu'un point d'accès permet une communication sans fil.

## Pour s'entraîner

Le quiz et le TD de ce module travaillent ces notions.

---

# Rappel de cours : Réseau – Infrastructures : câblage des réseaux locaux et distants



## Objectifs
- Identifier les principaux médias de réseau
- Distinguer les câbles droits et croisés
- Comprendre le rôle du répéteur et du concentrateur
- Reconnaître les éléments de câblage d'un réseau local

## 1. Les médias réseau

Un média réseau est le support qui transporte les signaux entre les équipements. Le support présente les médias en cuivre, les médias optiques et les médias sans fil. Le choix dépend notamment de la distance, du débit attendu, du type d'équipement et de l'environnement d'installation.

## 2. Les médias de cuivre

Les médias de cuivre transportent les signaux électriques. Le support présente notamment les câbles coaxiaux et les câbles à paires torsadées. Les câbles à paires torsadées sont utilisés avec des connecteurs RJ-45 dans les exemples de réseau Ethernet.

Les catégories de câbles citées dans le support présentent des caractéristiques de transmission et des distances maximales différentes.

## 3. Les médias optiques et sans fil

Les médias optiques utilisent la lumière pour transmettre les données. Le support présente des connecteurs de fibre et des distances variables selon le type de fibre utilisé.

Les médias sans fil transportent les données par ondes radio. Le support illustre notamment des points d'accès qui permettent à des équipements comme des ordinateurs portables de se connecter au réseau sans câble.

## 4. Les câbles droits et croisés

Le support donne des règles pour choisir le type de câble lors de l'interconnexion d'équipements Cisco.

**Câble droit :** les deux extrémités conservent le même ordre de fils. Le support indique son utilisation notamment pour relier un commutateur à un routeur, un commutateur à un PC ou serveur, et un concentrateur à un PC ou serveur.

**Câble croisé :** certaines paires sont inversées entre les deux extrémités. Le support cite notamment les liaisons entre équipements de même type ou certains raccordements directs : commutateur vers commutateur, concentrateur vers concentrateur, PC vers PC ou routeur vers routeur.

Le document présente également les codes de câblage T568A et T568B.

## 5. Le répéteur

Un **répéteur** reçoit un signal, le régénère et le transmet. Il permet de prolonger la distance de transmission en restaurant le signal et en le resynchronisant au niveau du bit.

## 6. Le concentrateur (Hub)

Un concentrateur est un répéteur multiport. Il permet de relier plusieurs équipements au réseau.

| Type de concentrateur | Fonction |
|---|---|
| Passif | Sert de point de connexion physique ; n'amplifie pas le signal |
| Actif | Amplifie le signal avant de le transmettre aux autres ports |
| Intelligent | Ajoute des fonctions de diagnostic et des capacités de gestion |

## À retenir
- Les médias réseau peuvent être en cuivre, optiques ou sans fil.
- Les câbles en cuivre utilisent notamment des paires torsadées et des connecteurs RJ-45.
- Le câble droit conserve le même ordre de fils aux deux extrémités.
- Le câble croisé inverse certaines paires entre les extrémités.
- T568A et T568B sont des codes de câblage présentés dans le support.
- Un répéteur régénère et resynchronise le signal.
- Un Hub est un répéteur multiport ; il peut être passif, actif ou intelligent.

## Pièges fréquents
- Confondre câble droit et câble croisé.
- Confondre un répéteur et un concentrateur : le concentrateur possède plusieurs ports.
- Croire qu'un concentrateur passif amplifie le signal.
- Confondre un média cuivre, un média optique et un média sans fil.

## Pour s'entraîner

Le quiz et le TD de ce module travaillent ces notions.

---

## Note sur les supports utilisés

Les rappels ont été construits à partir des supports de cours présents dans le dossier fourni, sans utiliser les fichiers de TD ou de travaux pratiques. Certains supports de réseau sont constitués en grande partie de diapositives illustrées ; les rappels correspondants reprennent uniquement les notions lisibles et identifiables dans ces supports. Les appellations d'outils et les informations historiques sont conservées dans le contexte des documents de cours.
