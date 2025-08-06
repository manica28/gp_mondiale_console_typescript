import { Materiel } from "./Materiel.js";

export class Incassable extends Materiel
{
    constructor(libelle: string, poids: number) // on dois redéclarer ces paramètres dans le constructeur de l’enfant pour pouvoir les transmettre à super
    {
        super(libelle, poids); // // Appel au constructeur de la classe parente Materiel
    }

    public info(): void 
    {
        console.log(`:::::::::::::::::::::::::::::::: Produit Matériel Fragile:`);
        console.log(`   - Libellé: ${this.getLibelle()}`);
        console.log(`   - Poids: ${this.getPoids()} kg`);
        console.log(`   - Type: Fragile (ne peut pas être transporté par voie maritime)`);
    }
}