import { Produit } from "./Produit.js";
export abstract class Cargaison
{
    private distance: number;
    protected produits: Produit[]= [];
    protected static readonly max_produit = 10;

    constructor(distance:number)
    {
        this.distance= distance;
    }

    getDistance(): number { return this.distance;}
    getProduits(): Produit[] { return this.produits;}

    setDistance( distance: number) : void { this.distance = distance;}

    // Méthode pour vérifier si un produit peut être ajouté à ce type de cargaison
    protected abstract peutAjouterProduit(produit: Produit): boolean;
    abstract ajouterProduit(produit: Produit): void  // prend en parametre un produit et l'ajoute au tableau de produit de classe
    abstract calculerFrais(produit : Produit): number // calcule et retourne le montant a payer + ffrais
    abstract sommeTotale(): number  // retourne le montant total de la cargaison
    abstract nbProduit():number  // retourne le nombre de produit de la cargaison
}