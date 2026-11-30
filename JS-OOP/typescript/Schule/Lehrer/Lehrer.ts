import { Person } from "../Persona.ts";

export class Lehrer extends Person {
    private _kuerzel: string;
    private _faecher: string[];

    constructor(vorname: string, nachname: string, alter: number, kuerzel: string, faecher: string[]) {
        super(vorname, nachname, alter);
        this._kuerzel = kuerzel;
        this._faecher = faecher;
    }

    get kuerzel(): string {
        return this._kuerzel;
    }

    get faecher(): string[] {
        return this._faecher;
    }

    unterrichtet(fach: string): boolean {
        return this._faecher.includes(fach);
    }

    public override getInfo(): string {
        return "Lehrer: " + super.getInfo() + " Kürzel: " + this._kuerzel + " Fächer: " + this._faecher.join(", ");
    }
}
