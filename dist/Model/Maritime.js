"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Maritime = void 0;
const Cargaison_1 = require("./Cargaison");
const Fragile_1 = require("./Fragile");
const Alimentaire_1 = require("./Alimentaire");
const Chimique_1 = require("./Chimique");
const Incassable_1 = require("./Incassable");
class Maritime extends Cargaison_1.Cargaison {
    constructor(distance) {
        super(distance);
    }
    peutAjouterProduit(produit) {
        return !(produit instanceof Fragile_1.Fragile);
    }
    calculerFrais(produit) {
        let tarifParKgKm = 0;
        let fraisFixe = 0;
        if (produit instanceof Alimentaire_1.Alimentaire) {
            fraisFixe = 5000;
            tarifParKgKm = 90;
        }
        else if (produit instanceof Chimique_1.Chimique) {
            tarifParKgKm = 500;
        }
        else if (produit instanceof Incassable_1.Incassable) //   "Si l’objet produit est une instance de la classe Incassable, alors applique un tarif de 400F/kg/km."
         {
            tarifParKgKm = 400;
        }
        return produit.getPoids() * this.getDistance() * tarifParKgKm + fraisFixe;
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
exports.Maritime = Maritime;
