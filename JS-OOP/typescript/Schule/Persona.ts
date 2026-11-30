export class Person {
    private _vorname: string;
    private _nachname: string;
    private _alter: number;

    constructor(vorname: string, nachname: string, alter: number) {
        this._vorname = vorname;
        this._nachname = nachname;
        this._alter = alter;
    }

    get vorname(): string {
        return this._vorname;
    }

    get nachname(): string {
        return this._nachname;
    }

    get alter(): number {
        return this._alter;
    }

    set alter(alter: number) {
        this._alter = alter;
    }

    public getInfo(): string {
        return this._vorname + " " + this._nachname + " (" + this._alter + " Jahre)";
    }

    public printdata(): void {
        console.log(this.getInfo());
    }
}
