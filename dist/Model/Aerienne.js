import { Cargaison } from "./Cargaison.js";
import { Alimentaire } from "./Alimentaire.js";
import { Chimique } from "./Chimique.js";
import { Materiel } from "./Materiel.js";
export class Aerienne extends Cargaison {
    constructor(distance) {
        super(distance);
    }
    peutAjouterProduit(produit) {
        return true;
    }
    calculerFrais(produit) {
        let prixparkm = 0;
        let frais = 5000;
        if (produit instanceof Alimentaire) {
            prixparkm = 300;
        }
        else if (produit instanceof Chimique) {
            prixparkm = 0;
        }
        else if (produit instanceof Materiel) {
            prixparkm = 1000;
        }
        return produit.getPoids() * this.getDistance() * prixparkm + frais;
    }
    ajouterProduit(produit) {
        if (this.nbProduit.length >= Cargaison.max_produit) {
            console.log("Cargaion pleine ! Impossoible d'ajouter plus de produits");
            return;
        }
        if (!this.peutAjouterProduit(produit)) {
            console.log("Le produit", produit.getLibelle(), "n'est pas compatible");
            return;
        }
        this.produits.push(produit);
        console.log(` Produit ${produit.getLibelle()} ajouté avec succès.`);
        console.log(` Montant actuel de la cargaison: ${this.sommeTotale()} FCFA`);
    }
    sommeTotale() {
        let total = 0;
        for (const produit of this.produits) {
            total += this.calculerFrais(produit);
        }
        return total;
    }
    nbProduit() {
        return this.produits.length;
    }
}
