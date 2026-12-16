import { Lehrer } from "./Lehrer/Lehrer.ts";
import { Schueler } from "./Schueler/schueler.ts";
import { Klasse } from "./Klasse/klasse.ts";

export class Schule {
    private _name: string;
    private _ort: string;
    private _lehrerliste: Lehrer[] = [];
    private _klassenliste: Klasse[] = [];

    constructor(name: string, ort: string) {
        this._name = name;
        this._ort = ort;
    }

    addLehrer(lehrer: Lehrer) {
        this._lehrerliste.push(lehrer);
    }

    addKlasse(klasse: Klasse) {
        this._klassenliste.push(klasse);
    }

    printdata() {
        console.log(`Schule: ${this._name} in ${this._ort}`);
        console.log(`Lehrer (${this._lehrerliste.length}):`);
        this._lehrerliste.forEach(lehrer => lehrer.printdata());
        this._klassenliste.forEach(klasse => klasse.printdata());
        console.log(`\nSchüler gesamt: ${this.anzahlSchueler()}`);
    }
}