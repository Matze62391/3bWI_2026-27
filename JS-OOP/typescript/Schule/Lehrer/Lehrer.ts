import { Person } from "../Persona.ts";

export class Lehrer extends Person {
    private _kuerzel: string;


    constructor(vorname: string, nachname: string, alter: number, kuerzel: string) {
        super(vorname, nachname, alter);
        this._kuerzel = kuerzel;
    }

    get kuerzel(): string {
        return this._kuerzel;
    }

    public override getInfo(): string {
        return "Lehrer: " + super.getInfo() + " Kürzel: " + this._kuerzel;
    }
}
