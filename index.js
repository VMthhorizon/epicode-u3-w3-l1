// 1) Quali sono i tipi primitivi principali in TypeScript?
// 1) string, boolean, number, null, undefined, any, never
// 2) Crea tre variabili tipizzate: una stringa con il tuo nome, un numero con la tua età, e un booleano che indica se stai studiando TypeScript.
const nome = "vincenzo";
const age = 27;
const studyingTs = true;
// 3) Tipizza il parametro della seguente funzione:
// const greet = (name) => { return "Ciao " + name }
const greet = (value) => {
    return "Ciao" + value;
};
// 4) Specifica il tipo di ritorno della seguente funzione:
const sum = (a, b) => {
    return a + b;
};
//Dato che entrambi i parametri della funzione sum, quindi a e b, sono di tipo number, il return sarà sempre un number
// 5) Crea una funzione che accetti un prezzo e restituisca il prezzo con IVA (22%). Usa i tipi appropriati.
const calculateIva = (a) => {
    return a + (a * 22) / 100;
};
console.log(calculateIva(50));
// 6) Crea una funzione che concateni due stringhe e restituisca la lunghezza totale.
const calculateStringLength = (a, b) => {
    let c = a.concat(b);
    return c.length;
};
console.log(calculateStringLength("luca", "marci"));
// 7) Cos'è un Type Union e come si scrive?
//Un type Union è un tipo che permette ad una variabile di poterle assegnar tipi di dato diversi, in base all'esigenza
let union;
union = "marco";
union = 3;
// 8) Crea una variabile che possa contenere un numero, null o undefined.
let flexible;
flexible = 8;
flexible = null;
flexible = undefined;
const meseCorrente = "Maggio";
// 10) Tipizza il seguente array di numeri nei due modi possibili:
// const numbers = [1, 2, 3]
const numbers = [1, 2, 3];
const number = [1, 2, 3];
// 11) Crea una tupla per definire un array di 5 elementi, i primi 3 devono essere stringhe e gli ultimi due numeri.
const tupla = [
    "marco",
    "luca",
    "giovanni",
    2,
    4,
];
const students = [
    {
        nome: "vincenzo",
        voto: 3,
    },
    {
        nome: "luca",
        voto: 4,
    },
];
// 17) Crea un oggetto che implementi l'interfaccia Auto.
const lamborghini = {
    tipo: "sportiva",
    colore: "nera",
    anno: 2006,
    ruote: 4,
};
const uomo1 = {
    nome: "vincenzo",
    cognome: "paolus",
    città: "napoli",
    età: 27,
};
const chihuaua = {
    nome: "fuffy",
    età: 4,
    pelo: "lungo",
};
const getPosts = async () => {
    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/posts/1/comments");
        if (response.ok) {
            const comments = await response.json();
            comments.id;
        }
    }
    catch (error) {
        console.log(error);
    }
};
export {};
