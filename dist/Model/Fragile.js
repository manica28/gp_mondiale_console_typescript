"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Fragile = void 0;
const Materiel_1 = require("./Materiel");
class Fragile extends Materiel_1.Materiel {
    constructor(libelle, poids) {
        super(libelle, poids);
    }
    info() {
        console.log(`:::::::::::::::::::::::::::::::: Produit Matériel Fragile:`);
        console.log(`   - Libellé: ${this.getLibelle}`);
        console.log(`   - Poids: ${this.getPoids} kg`);
        console.log(`   - Type: Fragile (ne peut pas être transporté par voie maritime)`);
    }
}
exports.Fragile = Fragile;
