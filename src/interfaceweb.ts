// Importation des modèles - sans extensions pour CommonJS
import { Alimentaire } from "./Model/Alimentaire.js";
import { Chimique } from "./Model/Chimique.js";
import { Fragile } from "./Model/Fragile.js";
import { Incassable } from "./Model/Incassable.js";
import { Aerienne } from "./Model/Aerienne.js";
import { Maritime } from "./Model/Maritime.js";
import { Routiere } from "./Model/Routiere.js";
import { Produit } from "./Model/Produit.js";

// Variables globales
let produits: Produit[] = [];
let cargaisons = {
    aerienne: new Aerienne(500),
    maritime: new Maritime(12000),
    routiere: new Routiere(9000)
};

// Initialisation avec des produits de test
function initialiserProduitsTest(): void {
    console.log('Initialisation des produits de test...');
    try {
        // Créer quelques produits de test
        const pommes = new Alimentaire("Pommes Bio", 100);
        const acide = new Chimique("Acide Sulfurique", 50, 8);
        const verre = new Fragile("Verre à Vin", 25);
        const metal = new Incassable("Pièces Métalliques", 200);
        
        // Ajouter des IDs
        (pommes as any).id = 1;
        (acide as any).id = 2;
        (verre as any).id = 3;
        (metal as any).id = 4;
        
        // Ajouter à la liste
        produits.push(pommes, acide, verre, metal);
        
        console.log('Produits de test créés:', produits.length);
        afficherProduits();
    } 
    catch (error) 
    {
        console.error('Erreur lors de l\'initialisation:', error);
    }
}

//:::::::::::::::::::::::::::::::::::::: 1. FONCTION POUR CRÉER UN PRODUIT
function creerProduit(): void {
    const typeElement = document.getElementById('typeProduit') as HTMLSelectElement;
    const libelleElement = document.getElementById('libelleProduit') as HTMLInputElement;
    const poidsElement = document.getElementById('poidsProduit') as HTMLInputElement;
    const degreToxiciteElement = document.getElementById('degreToxicite') as HTMLInputElement;

    const type = typeElement.value;
    const libelle = libelleElement.value.trim();
    const poids = parseInt(poidsElement.value);
    const degreToxicite = degreToxiciteElement ? parseInt(degreToxiciteElement.value) : 0;

    // Validation simple
    if (!libelle || !poids || poids <= 0) {
        alert("Libellé et poids obligatoires");
        return;
    }

    if (type === 'chimique' && (!degreToxicite || degreToxicite < 1 || degreToxicite > 10)) {
        alert("Degré de toxicité requis (1-10) pour les produits chimiques");
        return;
    }

    let produit: Produit;
    switch (type) {
        case 'alimentaire':
            produit = new Alimentaire(libelle, poids);
            break;
        case 'chimique':
            produit = new Chimique(libelle, poids, degreToxicite);
            break;
        case 'fragile':
            produit = new Fragile(libelle, poids);
            break;
        case 'incassable':
            produit = new Incassable(libelle, poids);
            break;
        default:
            alert("Type de produit non reconnu");
            return;
    }

    // Ajouter un ID unique
    (produit as any).id = Date.now();
    produits.push(produit);
    
    console.log(`Produit créé : ${produit.getLibelle()}`);
    afficherProduits();
    
    // Vider le formulaire
    libelleElement.value = '';
    poidsElement.value = '';
    if (degreToxiciteElement) degreToxiciteElement.value = '';
}

//:::::::::::::::::::::::::::::::::: 2. FONCTION POUR AFFICHER LES PRODUITS
function afficherProduits(): void {
    const container = document.getElementById('listeProduits');
    if (!container) return;
    
    if (produits.length === 0) {
        container.innerHTML = '<div class="empty-message">Aucun produit créé</div>';
        return;
    }

    container.innerHTML = produits.map((produit, index) => {
        let detailsSpecifiques = '';
        if (produit instanceof Chimique) {
            detailsSpecifiques = ` | Toxicité: ${produit.getDegreToxicite()}/10`;
        }
        
        const typeProduit = produit.constructor.name;
        
        return `
            <div class="produit-item">
                <div class="produit-info">
                    <div class="produit-nom">${produit.getLibelle()}</div>
                    <div class="produit-details">
                        Type: ${typeProduit} | Poids: ${produit.getPoids()}kg${detailsSpecifiques}
                    </div>
                </div>
            </div>
        `;
    }).join('');
    
    // Mettre à jour le select des produits
    remplirSelectProduits();
}

//:::::::::::::::::::::::::::::::::::: 3. FONCTION POUR AJOUTER UN PRODUIT À UNE CARGAISON
function ajouterDansCargaison(): void {
    const produitSelect = document.getElementById('produitSelect') as HTMLSelectElement;
    const cargaisonSelect = document.getElementById('cargaisonSelect') as HTMLSelectElement;
    
    if (!produitSelect || !cargaisonSelect) return;
    
    const produitIndex = parseInt(produitSelect.value);
    const typeCargaison = cargaisonSelect.value;
    
    if (isNaN(produitIndex) || !typeCargaison) {
        alert("Sélectionnez un produit et une cargaison");
        return;
    }

    // Vérifier que l'index est valide
    if (produitIndex < 0 || produitIndex >= produits.length) {
        alert("Produit non trouvé");
        return;
    }

    const produit = produits[produitIndex];
    
    // Vérification explicite pour TypeScript
    if (!produit) {
        alert("Erreur: produit non trouvé");
        return;
    }
    
    let cargaison;
    
    switch (typeCargaison) {
        case 'aerienne':
            cargaison = cargaisons.aerienne;
            break;
        case 'maritime':
            cargaison = cargaisons.maritime;
            break;
        case 'routiere':
            cargaison = cargaisons.routiere;
            break;
        default:
            alert("Type de cargaison non reconnu");
            return;
    }

    try {
        cargaison.ajouterProduit(produit);
        console.log(`Produit "${produit.getLibelle()}" ajouté à la cargaison ${typeCargaison}`);
        
        // Afficher les stats
        console.log(`Cargaison ${typeCargaison}:`);
        console.log(`- Nombre de produits: ${cargaison.nbProduit()}`);
        console.log(`- Montant total: ${cargaison.sommeTotale()} FCFA`);
        
    } catch (error) {
        alert(`Erreur : ${error}`);
    }
}

// :::::::::::::::::::::::::::::::::::::::::::::: AFFICHER DANS CARGAISON
function afficherCargaisons() {
    console.log('🚛 Affichage des cargaisons');
    
    // Mise à jour des statistiques pour chaque cargaison
    Object.keys(cargaisons).forEach(type => {
        const cargaison = cargaisons[type];
        const statsContainer = document.getElementById(`stats-${type}`);
        const produitsContainer = document.getElementById(`produits-${type}`);
        
        if (statsContainer) {
            statsContainer.innerHTML = `
                <div class="stat-item">
                    <div class="stat-value">${cargaison.nbProduit()}</div>
                    <div class="stat-label">Produits</div>
                </div>
                <div class="stat-item">
                    <div class="stat-value">${cargaison.sommeTotale().toLocaleString()}</div>
                    <div class="stat-label">FCFA</div>
                </div>
            `;
        }
        
        if (produitsContainer) {
            if (cargaison.produits.length === 0) {
                produitsContainer.innerHTML = '<div class="empty-message">Aucun produit dans cette cargaison</div>';
            } else {
                produitsContainer.innerHTML = cargaison.produits.map(produit => {
                    let detailsSpecifiques = '';
                    if (produit instanceof Chimique) {
                        detailsSpecifiques = ` | Toxicité: ${produit.getDegreToxicite()}/10`;
                    }
                    
                    return `
                        <div class="produit-cargaison">
                            <span>${produit.getLibelle()} (${produit.constructor.name})</span>
                            <span>${produit.getPoids()}kg${detailsSpecifiques} - ${produit.calculerPrix().toLocaleString()} FCFA</span>
                        </div>
                    `;
                }).join('');
            }
        }
    });
}


//::::::::::::::::::::::::::::: Fonctions utilitaires pour l'interface
function remplirSelectProduits(): void {
    const select = document.getElementById('produitSelect') as HTMLSelectElement;
    if (!select) return;
    
    select.innerHTML = '<option value="">-- Choisir un produit --</option>';
    produits.forEach((produit, index) => {
        const typeProduit = produit.constructor.name;
        select.innerHTML += `<option value="${index}">${produit.getLibelle()} (${typeProduit})</option>`;
    });
}

// Gestion du formulaire
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM chargé, initialisation...');
    
    // Initialiser les produits de test AVANT tout le reste
    initialiserProduitsTest();
    
    // Gestion du champ toxicité
    const typeProduitSelect = document.getElementById('typeProduit') as HTMLSelectElement;
    const degreToxiciteGroup = document.getElementById('degreToxiciteGroup');
    
    if (typeProduitSelect) {
        console.log('✓ Select type produit trouvé');
        // Masquer le champ toxicité par défaut
        if (degreToxiciteGroup) {
            degreToxiciteGroup.style.display = 'none';
            console.log('✓ Champ toxicité masqué');
        }
        
        typeProduitSelect.addEventListener('change', function() {
            if (degreToxiciteGroup) {
                degreToxiciteGroup.style.display = this.value === 'chimique' ? 'block' : 'none';
            }
        });
    } else {
        console.error('✗ Select type produit non trouvé');
    }
    
    // Vérifier les autres éléments
    const elements = ['libelleProduit', 'poidsProduit', 'listeProduits', 'produitSelect', 'cargaisonSelect'];
    elements.forEach(id => {
        const element = document.getElementById(id);
        if (element) {
            console.log(`✓ Élément ${id} trouvé`);
        } else {
            console.error(`✗ Élément ${id} non trouvé`);
        }
    });
});

// Rendre les fonctions globales
(window as any).creerProduit = creerProduit;
(window as any).afficherProduits = afficherProduits;
(window as any).ajouterDansCargaison = ajouterDansCargaison;
(window as any).afficherCargaisons= afficherCargaisons;
(window as any).initialiserProduitsTest = initialiserProduitsTest;

console.log('Script interfaceweb.ts chargé et prêt');