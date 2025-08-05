import { Cargaison } from "./Cargaison";
import { Produit } from "./Produit";
import { Alimentaire } from "./Alimentaire";
import {Chimique  } from "./Chimique";
import {Materiel  } from "./Materiel";

export class Aerienne extends Cargaison{
    constructor(distance: number)
    {
        super(distance);
    }

    public peutAjouterProduit(produit: Produit): boolean 
    {
        return true;
    }

    public calculerFrais(produit: Produit): number 
    {
        let prixparkm=0;
        let frais=5000;

        if(produit instanceof Alimentaire)
        {
            prixparkm= 300;
        }
        else if(produit instanceof Chimique)
        {
            prixparkm=0;
        }
        else if(produit instanceof Materiel)
        {
            prixparkm= 1000;
        }
        return produit.getPoids() * this.getDistance() * prixparkm + frais;
    }

     public ajouterProduit(produit: Produit): void 
     {
            if(this.nbProduit.length >= Cargaison.max_produit)
            {
                console.log("Cargaion pleine ! Impossoible d'ajouter plus de produits");
                return;
            }

            if(!this.peutAjouterProduit(produit))
            {
                console.log("Le produit", produit.getLibelle() , "n'est pas compatible");
                return;
            }

            this.produits.push(produit);
            console.log(` Produit ${produit.getLibelle()} ajouté avec succès.`);
            console.log(` Montant actuel de la cargaison: ${this.sommeTotale()} FCFA`); 
        }

        public sommeTotale(): number
        {
            let total= 0;
            for(const produit of this.produits)
            {
                total += this.calculerFrais(produit);
            }
            return total;
        }

        public nbProduit(): number 
        {
            return this.produits.length;
        }  
}