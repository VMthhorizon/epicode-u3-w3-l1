// 1) Quali sono i tipi primitivi principali in TypeScript?

import { TupleType } from "typescript";

// 1) string, boolean, number, null, undefined, any, never

// 2) Crea tre variabili tipizzate: una stringa con il tuo nome, un numero con la tua età, e un booleano che indica se stai studiando TypeScript.

const nome: string = "vincenzo";
const age: number = 27;
const studyingTs: boolean = true;

// 3) Tipizza il parametro della seguente funzione:
// const greet = (name) => { return "Ciao " + name }

const greet = (value: string) => {
  return "Ciao" + value;
};

// 4) Specifica il tipo di ritorno della seguente funzione:
const sum = (a: number, b: number) => {
  return a + b;
};

//Dato che entrambi i parametri della funzione sum, quindi a e b, sono di tipo number, il return sarà sempre un number

// 5) Crea una funzione che accetti un prezzo e restituisca il prezzo con IVA (22%). Usa i tipi appropriati.

const calculateIva = (a: number) => {
  return a + (a * 22) / 100;
};

console.log(calculateIva(50));

// 6) Crea una funzione che concateni due stringhe e restituisca la lunghezza totale.

const calculateStringLength = (a: string, b: string) => {
  let c = a.concat(b);
  return c.length;
};

console.log(calculateStringLength("luca", "marci"));

// 7) Cos'è un Type Union e come si scrive?

//Un type Union è un tipo che permette ad una variabile di poterle assegnar tipi di dato diversi, in base all'esigenza

let union: string | number;

union = "marco";
union = 3;

// 8) Crea una variabile che possa contenere un numero, null o undefined.

let flexible: number | null | undefined;
flexible = 8;
flexible = null;
flexible = undefined;

// 9) Crea un tipo per rappresentare i giorni della settimana usando union di stringhe letterali.

type Month =
  | "Gennaio"
  | "Febbraio"
  | "Marzo"
  | "Aprile"
  | "Maggio"
  | "Giugno"
  | "Luglio"
  | "Agosto"
  | "Settembre"
  | "Ottobre"
  | "Novembre"
  | "Dicembre";

const meseCorrente: Month = "Maggio";

// 10) Tipizza il seguente array di numeri nei due modi possibili:
// const numbers = [1, 2, 3]

const numbers: number[] = [1, 2, 3];
const number: Array<number> = [1, 2, 3];

// 11) Crea una tupla per definire un array di 5 elementi, i primi 3 devono essere stringhe e gli ultimi due numeri.

const tupla: readonly [string, string, string, number, number] = [
  "marco",
  "luca",
  "giovanni",
  2,
  4,
];

// 12) Qual è la differenza tra type e interface?

// interface sono pricipalmente utilizzati per "creare" la forma di un oggetto al quale poi assegnerò delle coppie chiave valore
// i type hanno un utilizzo piu esteso, principalmente usati per "creare" un tipo di dato personalizzabile per poi assegnarlo ad una singola variabile
// inoltre gl inteface come ereditarietà hanno extends, che permette di appunti di ereditare le coppie chiave valori in un altro oggetto

// 13) Definisci un'interfaccia in TypeScript per un oggetto dotato di proprietà "firstname", "lastname", e "age".

interface MySelf {
  firstName: string;
  lastName: string;
  age: number;
}

// 14) Crea un'interfaccia per un utente con email obbligatoria e telefono opzionale.

interface Utente {
  email: string;
  telefono?: number;
}

// 15) Crea un array tipizzato di oggetti "Studente" con nome e voto.

interface Studente {
  nome: string;
  voto: number;
}

const students: Studente[] = [
  {
    nome: "vincenzo",
    voto: 3,
  },
  {
    nome: "luca",
    voto: 4,
  },
];

// 16) Crea un'interfaccia base "Veicolo" e estendila per creare "Auto".

interface Veicolo {
  tipo: string;
  colore: string;
  anno: number;
}

interface Auto extends Veicolo {
  tipo: string;
  colore: string;
  anno: number;
  ruote: number;
}

// 17) Crea un oggetto che implementi l'interfaccia Auto.

const lamborghini: Auto = {
  tipo: "sportiva",
  colore: "nera",
  anno: 2006,
  ruote: 4,
};

// 18) Cosa sono i Generics in TypeScript?

// i Generics sono dei type che vengono passati come argomenti all'interno di un interfaccia ad esempio ad un valore di una chiave di un oggetto: esempio

interface Umano<C> {
  nome: C;
  cognome: C;
  città: string;
  età: number;
}

const uomo1: Umano<string> = {
  nome: "vincenzo",
  cognome: "paolus",
  città: "napoli",
  età: 27,
};

// 19) È possibile avere più tipi generici in un'interfaccia?

// si certo esempio:

interface Cane<C, B> {
  nome: C;
  età: B;
  pelo: string;
}

const chihuaua: Cane<string, number> = {
  nome: "fuffy",
  età: 4,
  pelo: "lungo",
};

// 20) Crea un'interfaccia generica per una risposta API.

export interface Comments {
  postId: number;
  id: number;
  name: string;
  email: string;
  body: string;
}

const getPosts = async () => {
  try {
    const response = await fetch(
      "https://jsonplaceholder.typicode.com/posts/1/comments",
    );
    if (response.ok) {
      const comments: Comments = await response.json();
      comments.id;
    }
  } catch (error) {
    console.log(error);
  }
};
