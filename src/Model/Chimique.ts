import { Produit } from "./Produit.js";
export class Chimique extends Produit{
    
    private degreToxicite: number;

    constructor(libelle: string, poids: number, degreToxicite: number)
    {
        super(libelle, poids);
        this.degreToxicite=degreToxicite;
    }

    getDegreToxicite(): number {return this.degreToxicite;}

    setDegreToxicite(degre:number): void
    {
        if(degre >=1 && degre <=10)
        {
            this.degreToxicite= degre;
        }
        else
        {
            throw new Error ("Le degré de toxicité doit etre entre 1 et 5");
        }
    }

    public info(): void {
        console.log(`::::::::::::::::::::::::::::::::::::: Produit Chimique:`);
        console.log(`   - Libellé: ${this.getLibelle()}`);
        console.log(`   - Poids: ${this.getPoids()} kg`);
        console.log(`   - Degré de toxicité: ${this.degreToxicite}/10`);   
    }
}