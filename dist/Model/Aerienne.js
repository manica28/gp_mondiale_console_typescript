"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Aerienne = void 0;
const Cargaison_1 = require("./Cargaison");
const Alimentaire_1 = require("./Alimentaire");
const Chimique_1 = require("./Chimique");
const Materiel_1 = require("./Materiel");
class Aerienne extends Cargaison_1.Cargaison {
    constructor(distance) {
        super(distance);
    }
    peutAjouterProduit(produit) {
        return true;
    }
    calculerFrais(produit) {
        let prixparkm = 0;
        let frais = 5000;
        if (produit instanceof Alimentaire_1.Alimentaire) {
            prixparkm = 300;
        }
        else if (produit instanceof Chimique_1.Chimique) {
            prixparkm = 0;
        }
        else if (produit instanceof Materiel_1.Materiel) {
            prixparkm = 1000;
        }
        return produit.getPoids() * this.getDistance() * prixparkm + frais;
    }
    ajouterProduit(produit) {
        if (this.nbProduit.length >= Cargaison_1.Cargaison.max_produit) {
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
exports.Aerienne = Aerienne;
