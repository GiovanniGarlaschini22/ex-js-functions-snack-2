/* CONSEGNA SNACK 7
Crea una funzione che ferma un timer dopo un certo tempo.
Scrivi una funzione eseguiEferma che accetta un messaggio, un tempo di avvio e un tempo di stop.
Il messaggio deve essere stampato a intervalli regolari, ma si deve fermare dopo il tempo di stop.
*/

function eseguiEferma(messaggio, tempoAvvio, tempoStop) {
    
    const id = setInterval(() => {
        console.log(messaggio);
    }, tempoAvvio);

    setTimeout(() => {
        clearInterval(id);
        console.log('timer in stop');
    }, tempoStop);
};

eseguiEferma('timer in corso', 1000, 10000);