class Tier {
    private _name: string;
    private _farbe: string;
    private _gewicht: number;
    private _alter: number;

    constructor(name: string, farbe: string, gewicht: number, alter: number) {
        this._name = name;
        this._farbe = farbe;
        this._gewicht = gewicht;
        this._alter = alter;
    }
    
    set farbe(farbe: string) {
        this._farbe = farbe;
    }

    get farbe(): string {
        return this._farbe;
    }

    set name(name: string) {
        this._name = name;
    }

    get name(): string {
        return this._name;
    }
    
    public getInfo(): string {
        return this._name + " " + this._farbe + " " + this._gewicht + " " + this._alter;
    }
    
    public printConsole(): void {
        console.log(this.getInfo());
    }
}


class Affe extends Tier {
    private _anzahlBeine: number;
    private _iqLernen: number;

    constructor(name: string, farbe: string, gewicht: number, alter: number, anzahlBeine: number, iqLernen: number) {
        super(name, farbe, gewicht, alter);
        this._anzahlBeine = anzahlBeine;
        this._iqLernen = iqLernen;
    }

    set iqLernen(iqLernen: number) {
        this._iqLernen = iqLernen;
    }

    get iqLernen(): number {
        return this._iqLernen;
    }

    public getInfo(): string {
        return super.getInfo() + " " + this._anzahlBeine + " " + this._iqLernen;
    }
}

const tier = new Tier ("Tiger", "Orange", 200, 5);
const affe = new Affe("Schimpanse", "Braun", 70, 3, 2, 120);


tier.printConsole();
affe.printConsole();