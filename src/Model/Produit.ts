export abstract class Produit
{
    private libelle: string;
    private poids: number;

    constructor(libelle: string, poids: number)
    {
        this.libelle= libelle;
        this.poids= poids;
    }

    getLibelle(): string {return this.libelle;}
    getPoids(): number {return this.poids;}
    
    setLibelle(libelle: string): void {this.libelle=libelle;}
    setPoids(poids: number): void {this.poids=poids;}


    abstract info() : void;
    
}