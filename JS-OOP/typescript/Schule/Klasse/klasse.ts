import { Lehrer } from "../Lehrer/Lehrer.ts";
import { Schueler } from "../Schueler/schueler.ts";

export class Klasse {
    private _name: string;
    private _maxSchueler: number;
    private _klassenvorstand: Lehrer;
    private _schuelerliste: Schueler[] = [];

    constructor(name: string, maxSchueler: number, klassenvorstand: Lehrer) {
        this._name = name;
        this._maxSchueler = maxSchueler;
        this._klassenvorstand = klassenvorstand;
    }

    get name(): string {
        return this._name;
    }

    get klassenvorstand(): Lehrer {
        return this._klassenvorstand;
    }

    get schuelerliste(): Schueler[] {
        return this._schuelerliste;
    }

    addSchueler(schueler: Schueler) {
        if (this._schuelerliste.length < this._maxSchueler) {
            this._schuelerliste.push(schueler);
        } else {
            console.log("Klasse " + this._name + " ist voll. Schüler konnte nicht hinzugefügt werden.");
        }
    }

    removeSchueler(schueler: Schueler) {
        const index = this._schuelerliste.indexOf(schueler);
        if (index !== -1) {
            this._schuelerliste.splice(index, 1);
        } else {
            console.log("Schüler ist nicht in der Klasse " + this._name + ".");
        }
    }

    klassenschnitt(): number {
        if (this._schuelerliste.length === 0) {
            return 0;
        }
        const summe = this._schuelerliste.reduce((sum, schueler) => sum + schueler.durchschnitt(), 0);
        return +(summe / this._schuelerliste.length).toFixed(2);
    }

    besterSchueler(): Schueler | undefined {
        if (this._schuelerliste.length === 0) {
            return undefined;
        }
        return this._schuelerliste.reduce((bester, s) => s.durchschnitt() < bester.durchschnitt() ? s : bester);
    }

    printdata() {
        console.log(`\nKlasse: ${this._name} (${this._schuelerliste.length}/${this._maxSchueler} Schüler)`);
        console.log(`Klassenvorstand: ${this._klassenvorstand.vorname} ${this._klassenvorstand.nachname}`);
        this._schuelerliste.forEach(schueler => schueler.printdata());
        console.log(`Klassenschnitt: ${this.klassenschnitt()}`);
    }
}
