/* CONSEGNA SNACK 5
Crea una funzione stampaOgniSecondo con setInterval.
Definisci una funzione che accetta un messaggio e lo stampa ogni secondo.
Nota: Questa funzione creerà un loop infinito. Interrompilo manualmente o usa clearInterval() in un altro script.
*/

function stampaOgniSecondo(messaggio) {
    return setInterval (() => {
        console.log(messaggio)
    }, 1000);
};

const id = stampaOgniSecondo('counter avviato!');

setTimeout(() => {
    clearInterval(id);
    console.log("metti in stop il counter");
}, 5000);