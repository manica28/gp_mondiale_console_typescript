"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Chimique = void 0;
const Produit_1 = require("./Produit");
class Chimique extends Produit_1.Produit {
    constructor(libelle, poids, degreToxicite) {
        super(libelle, poids);
        this.degreToxicite = degreToxicite;
    }
    getDegreToxicite() { return this.degreToxicite; }
    setDegreToxicite(degre) {
        if (degre >= 1 && degre <= 10) {
            this.degreToxicite = degre;
        }
        else {
            throw new Error("Le degré de toxicité doit etre entre 1 et 5");
        }
    }
    info() {
        console.log(`::::::::::::::::::::::::::::::::::::: Produit Chimique:`);
        console.log(`   - Libellé: ${this.getLibelle()}`);
        console.log(`   - Poids: ${this.getPoids()} kg`);
        console.log(`   - Degré de toxicité: ${this.degreToxicite}/10`);
    }
}
exports.Chimique = Chimique;
