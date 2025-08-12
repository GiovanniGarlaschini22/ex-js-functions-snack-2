/* CONSEGNA SNACK 1
Crea una funzione che somma due numeri.
Crea una funzione dichiarativa chiamata somma che accetta due numeri e restituisce la loro somma.
Poi, definisci la stessa funzione somma ma come funzione anonima assegnata a una variabile.
Quindi, riscrivi la funzione somma con la sintassi delle arrow functions.
*/

/*
Funzione Dichiarativa
*/
function sommaDichiarativa(a, b) {
    return a + b;
};

console.log("funzione dichiarativa:", sommaDichiarativa(5, 3));

/*
Funzione anonima assegnata ad una variabile
*/
const sommaAnonima = function(a, b){
    return a + b;
};

console.log("funzione anonima:", sommaAnonima(5, 3));

/*
Arrow Function
*/
const sommaArrowFunction = (a, b) => {
    return a + b;
};

console.log("arrow function:", sommaArrowFunction(5, 3));