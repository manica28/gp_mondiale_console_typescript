import { Cargaison } from "./Cargaison";
import { Produit } from "./Produit";
import { Fragile} from "./Fragile";
import { Alimentaire } from "./Alimentaire";
import {Chimique  } from "./Chimique";
import { Incassable } from "./Incassable";

export class Maritime extends Cargaison
{
            constructor(distance:number)
            {
                super(distance);
            }

             public peutAjouterProduit(produit: Produit): boolean 
            {
                    return !(produit instanceof Fragile);
            }


            public calculerFrais(produit: Produit): number 
            {
                let tarifParKgKm = 0;
                let fraisFixe= 0;

                if (produit instanceof Alimentaire) 
                {
                    fraisFixe = 5000; 
                    tarifParKgKm = 90;
                } 
                else if (produit instanceof Chimique) 
                {
                    tarifParKgKm = 500;
                } 
                else if (produit instanceof Incassable) //   "Si l’objet produit est une instance de la classe Incassable, alors applique un tarif de 400F/kg/km."
                {
                    tarifParKgKm = 400;
                }
                return produit.getPoids() * this.getDistance() * tarifParKgKm + fraisFixe;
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