/* CONSEGNA SNACK 4
Crea un generatore di funzioni creaTimer
Scrivi una funzione creaTimer che accetta un tempo (in ms) e restituisce una nuova funzione che avvia un setTimeout per stampare "Tempo scaduto!".
*/

const creaTimer = (tempo) => {
    return () => {
        setTimeout(() => {
            console.log("Tempo scaduto!");
        }, tempo);
    };
};

const timer4sec = creaTimer(4000);

console.log("Avvio Timer di 4 secondi");
timer4sec();