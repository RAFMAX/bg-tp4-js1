"use strict"; // [Cours ch3, slide 30] Mode strict

// [Cours ch3, slide 34] Tableau d'objets littéraux { clé: valeur }
// La dernière valeur des données de l'énoncé n'est pas utilisée pour la délibération.
const Students = [
    { id: 1000, nom: "JOHN", prenom: "DOE", note: 14, extra: 5 },
    { id: 2000, nom: "BOB", prenom: "CARLTON", note: 7, extra: 1 },
    { id: 3000, nom: "RAYANE", prenom: "SMITH", note: 13, extra: 3 }
];

/**
 * Parcourt les étudiants et affiche le résultat de chacun, un par un.
 */
function A() {
    // [Cours ch3, slide 37] Boucle for..of : parcours des éléments d'un tableau
    for (const student of Students) {
        // [Cours ch3, slide 36] Opérateur ternaire : condition ? valeur si vrai : valeur si faux
        const resultat = B(student.note) ? "ADMIS" : "AJOURNÉ";
        console.log(`${student.id}: ${resultat}`);
    }
}

/**
 * @param {number} note - moyenne (float)
 * @returns {boolean} true si la note est supérieure ou égale à 10
 */
function B(note) {
    // [Cours ch3, slide 35] Opérateur de comparaison >= (retourne un booléen)
    return note >= 10;
}
