"use strict"; // [Cours slide __] Mode strict

// [Cours slide __] Tableau d'objets littéraux { clé: valeur }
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
    // [Cours slide __] Boucle for..of : parcours des éléments d'un tableau
    for (const student of Students) {
        // [Cours slide __] Opérateur ternaire : condition ? valeur si vrai : valeur si faux
        const resultat = B(student.note) ? "ADMIS" : "AJOURNÉ";
        console.log(`${student.id}: ${resultat}`);
    }
}

/**
 * @param {number} note - moyenne (float)
 * @returns {boolean} true si la note est supérieure ou égale à 10
 */
function B(note) {
    // [Cours slide __] Opérateur de comparaison >= (retourne un booléen)
    return note >= 10;
}
