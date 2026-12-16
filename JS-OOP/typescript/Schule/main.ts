import { Schule } from "./Schule.ts";
import { Lehrer } from "./Lehrer/Lehrer.ts";
import { Klasse } from "./Klasse/klasse.ts";
import { Schueler } from "./Schueler/schueler.ts";
import { Person } from "./Persona.ts";

const schule = new Schule("HTL Dornbirn", "Dornbirn");

const lehrer1 = new Lehrer("Lisa", "Hutter", 45, "HUL");
const lehrer2 = new Lehrer("Sabine", "Wagner", 38, "WAG");
const lehrer3 = new Lehrer("Thomas", "Gruber", 52, "GRU");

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

klasse1.removeSchueler(klasse1.schuelerliste[0]);
console.log(`\nNach dem Entfernen hat ${klasse1.name} ${klasse1.schuelerliste.length} Schüler.`);