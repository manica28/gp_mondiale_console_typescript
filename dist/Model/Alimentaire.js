import { Produit } from "./Produit.js";
export class Alimentaire extends Produit {
    constructor(libelle, poids) {
        super(libelle, poids);
    }
    info() {
        console.log(`:::::::::::::::::::::::::: Produit Alimentaire:`);
        console.log(`   - Libellé: ${this.getLibelle()}`);
        console.log(`   - Poids: ${this.getPoids()} kg`);
    }
}
