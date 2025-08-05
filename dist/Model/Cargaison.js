"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Cargaison = void 0;
class Cargaison {
    constructor(distance) {
        this.produits = [];
        this.distance = distance;
    }
    getDistance() { return this.distance; }
    getProduits() { return this.produits; }
    setDistance(distance) { this.distance = distance; }
}
exports.Cargaison = Cargaison;
Cargaison.max_produit = 10;
