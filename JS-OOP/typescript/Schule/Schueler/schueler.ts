import { Person } from "../Persona.ts";

export class Schueler extends Person {
    private _Schulnummer: number;
    private _noten: number[] = [];
    private static vornamen = ["Anna", "Lukas", "Lena", "David", "Sophie", "Elias", "Mia", "Jonas"];
    private static nachnamen = ["Müller", "Gruber", "Huber", "Wagner", "Fischer", "Moser", "Berger", "Bauer"];

    constructor(vorname: string, nachname: string, alter: number, schulnummer: number) {
        super(vorname, nachname, alter);
        this._Schulnummer = schulnummer;
    }

    get schulnummer(): number {
        return this._Schulnummer;
    }

    get noten(): number[] {
        return this._noten;
    }

    addNote(note: number) {
        if (note >= 1 && note <= 5) {
            this._noten.push(note);
        } else {
            console.log("Ungültige Note: " + note + " (nur 1 bis 5 erlaubt)");
        }
    }

    durchschnitt(): number {
        if (this._noten.length === 0) {
            return 0;
        }
        const summe = this._noten.reduce((sum, note) => sum + note, 0);
        return +(summe / this._noten.length).toFixed(2);
    }

    public override getInfo(): string {
        return this._Schulnummer + ". " + super.getInfo() + " Noten: [" + this._noten.join(", ") + "] Schnitt: " + this.durchschnitt();
    }

    static random(schulnummer: number): Schueler {
        const schueler = new Schueler(
            this.vornamen[Math.floor(Math.random() * this.vornamen.length)],
            this.nachnamen[Math.floor(Math.random() * this.nachnamen.length)],
            Math.floor(Math.random() * 5) + 14,
            schulnummer
        );
        for (let i = 0; i < 5; i++) {
            schueler.addNote(Math.floor(Math.random() * 5) + 1);
        }
        return schueler;
    }
}
