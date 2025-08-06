import { Materiel } from "./Materiel.js";
export class Incassable extends Materiel {
    constructor(libelle, poids) {
        super(libelle, poids); // // Appel au constructeur de la classe parente Materiel
    }
    info() {
        console.log(`:::::::::::::::::::::::::::::::: Produit Matériel Fragile:`);
        console.log(`   - Libellé: ${this.getLibelle()}`);
        console.log(`   - Poids: ${this.getPoids()} kg`);
        console.log(`   - Type: Fragile (ne peut pas être transporté par voie maritime)`);
    }
}
