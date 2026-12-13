"use strict"; // [Cours slide __] Mode strict

// [Cours slide __] Constantes (const) : valeurs qui ne changent pas
const NOM = "John";      // type string
const PRENOM = "Doe";    // type string
const AGE = 30;          // type number
const NOTE = 15;         // type number
const PI = 3.14;         // type number

// [Cours slide __] Fonctions, et affichage avec console.log()
function f1() {
    console.log(NOM);
}

function f2() {
    console.log(PRENOM);
}

function f3() {
    // [Cours slide __] Template literal : insertion de variables dans une chaîne
    console.log(`${NOM}-${PRENOM}`);
}

function f4() {
    console.log(AGE);
}

function f5() {
    console.log(NOTE);
}

function f6() {
    console.log(PI);
}
