export class Cargaison {
    distance;
    produits = [];
    static max_produit = 10;
    constructor(distance) {
        this.distance = distance;
    }
    getDistance() { return this.distance; }
    getProduits() { return this.produits; }
    setDistance(distance) { this.distance = distance; }
}
