import { Materiel } from "./Materiel.js";
export class Fragile extends Materiel {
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
