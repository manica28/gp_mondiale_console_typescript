export class Produit {
    libelle;
    poids;
    constructor(libelle, poids) {
        this.libelle = libelle;
        this.poids = poids;
    }
    getLibelle() { return this.libelle; }
    getPoids() { return this.poids; }
    setLibelle(libelle) { this.libelle = libelle; }
    setPoids(poids) { this.poids = poids; }
}
