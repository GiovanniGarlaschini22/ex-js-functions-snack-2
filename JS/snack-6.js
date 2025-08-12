/* CONSEGNA SNACK 6
Crea un contatore automatico con setInterval
Definisci una funzione creaContatoreAutomatico che accetta un intervallo di tempo e restituisce una funzione che avvia un setInterval, incrementando un contatore e stampandolo.
*/

const contatoreAutomatico = (intervallo) => {
    let contatore = 0;

    return () => {
        const intervalId = setInterval(() => {
            contatore++;
            console.log(`Contatore: ${contatore}`);
        }, intervallo);
        return intervalId;
    };
};