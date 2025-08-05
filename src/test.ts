import { Alimentaire } from "./Model/Alimentaire";
import { Chimique } from "./Model/Chimique";
import { Fragile } from "./Model/Fragile";
import { Incassable } from "./Model/Incassable";
import { Aerienne } from "./Model/Aerienne";
import { Maritime } from "./Model/Maritime";
import { Routiere } from "./Model/Routiere";

console.log("\n\n ::::::::::::::::::::: BIENVENUE SURE VOTRE APPLICATION GP DU MONDE DE GESTION DES CARGAISONS :::::::::::::::::::::::::::::");

const pommes = new Alimentaire("Pommes Bio", 500);
const acide = new Chimique("Acide Sufurique", 25, 8);
const verres = new Fragile("Assiettes", 15);
const machines = new Incassable("Machines à laver", 200);
console.log();


const cargaisonAerienne= new Aerienne(500);
const cargaisonMaritime = new Maritime(12000);
const cargaisonRoutiere = new Routiere(9000);

// ajout de produits
console.log("\n::::::::::::::::::::::: CARGAISON AERIENNE ::::::::::::::::::::::::::\n");
cargaisonAerienne.ajouterProduit(pommes);
cargaisonAerienne.ajouterProduit(machines);
cargaisonAerienne.ajouterProduit(verres);
console.log();

console.log("\n::::::::::::::::::::::: CARGAISON MARITIME ::::::::::::::::::::::::::\n");
cargaisonMaritime.ajouterProduit(machines);
cargaisonMaritime.ajouterProduit(verres);
cargaisonMaritime.ajouterProduit(acide);
console.log();

console.log("\n::::::::::::::::::::::: CARGAISON ROUTIERE ::::::::::::::::::::::::::\n");
cargaisonRoutiere.ajouterProduit(acide);
console.log();

console.log("\n\n::::::::::::::::::::::: LISTE DES CARGAISONS ::::::::::::::::::::::::::");
console.log("Cargaison Aérienne :");
console.log(`• Nombre de produits:${cargaisonAerienne.nbProduit()} `);
console.log(`• Montant total : ${cargaisonAerienne.sommeTotale()} FCFA`);
console.log(`• Distance: ${cargaisonAerienne.getDistance()} km\n`);

console.log(" CARGAISON MARITIME:");
console.log(`   • Nombre de produits: ${cargaisonMaritime.nbProduit()}`);
console.log(`   • Montant total: ${cargaisonMaritime.sommeTotale()} F`);
console.log(`   • Distance: ${cargaisonMaritime.getDistance()} km\n`);

console.log(" CARGAISON ROUTIÈRE:");
console.log(`   • Nombre de produits: ${cargaisonRoutiere.nbProduit()}`);
console.log(`   • Montant total: ${cargaisonRoutiere.sommeTotale()} F`);
console.log(`   • Distance: ${cargaisonRoutiere.getDistance()} km\n`);




