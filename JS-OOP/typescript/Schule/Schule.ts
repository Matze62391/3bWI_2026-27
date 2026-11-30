import { Lehrer } from "./Lehrer/Lehrer.ts";
import { Schueler } from "./Schueler/schueler.ts";
import { Klasse } from "./Klasse/klasse.ts";

class Schule {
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

    anzahlSchueler(): number {
        return this._klassenliste.reduce((sum, klasse) => sum + klasse.schuelerliste.length, 0);
    }

    lehrerFuerFach(fach: string): Lehrer[] {
        return this._lehrerliste.filter(lehrer => lehrer.unterrichtet(fach));
    }

    printdata() {
        console.log(`Schule: ${this._name} in ${this._ort}`);
        console.log(`Lehrer (${this._lehrerliste.length}):`);
        this._lehrerliste.forEach(lehrer => lehrer.printdata());
        this._klassenliste.forEach(klasse => klasse.printdata());
        console.log(`\nSchüler gesamt: ${this.anzahlSchueler()}`);
    }
}


const schule = new Schule("HTL Dornbirn", "Dornbirn");

const lehrer1 = new Lehrer("Martin", "Huber", 45, "HUB", ["Mathematik", "Physik"]);
const lehrer2 = new Lehrer("Sabine", "Wagner", 38, "WAG", ["Deutsch", "Englisch"]);
const lehrer3 = new Lehrer("Thomas", "Gruber", 52, "GRU", ["Programmieren", "Mathematik"]);

schule.addLehrer(lehrer1);
schule.addLehrer(lehrer2);
schule.addLehrer(lehrer3);

const klasse1 = new Klasse("3bWI", 25, lehrer3);
const klasse2 = new Klasse("2aWI", 25, lehrer2);

for (let i = 1; i <= 8; i++) {
    klasse1.addSchueler(Schueler.random(i));
}
for (let i = 1; i <= 6; i++) {
    klasse2.addSchueler(Schueler.random(i));
}

schule.addKlasse(klasse1);
schule.addKlasse(klasse2);

schule.printdata();

const mathelehrer = schule.lehrerFuerFach("Mathematik");
console.log(`\nLehrer für Mathematik (${mathelehrer.length}):`);
mathelehrer.forEach(lehrer => lehrer.printdata());

const bester = klasse1.besterSchueler();
if (bester) {
    console.log(`\nBester Schüler in ${klasse1.name}:`);
    bester.printdata();
}

klasse1.removeSchueler(klasse1.schuelerliste[0]);
console.log(`\nNach dem Entfernen hat ${klasse1.name} ${klasse1.schuelerliste.length} Schüler.`);