// ==============================
// Constantes de configuration
// ==============================
const carTitle = document.getElementById('car-title');
const mainImg = document.getElementById('main-img');
const specsList = document.getElementById('car-specs');
const highlightsDiv = document.getElementById('car-highlights');
const galleryDiv = document.getElementById('car-gallery');

const carId = new URLSearchParams(window.location.search).get('id');
const API_URL = `https://ton-backend-url/api/cars/${carId}`; // remplace par ton URL

// ==============================
// Gestion des erreurs
// ==============================
function handleError(element, message) {
    element.textContent = `Erreur : ${message}`;
    console.error(message);
}

// ==============================
// Fonction de récupération des données
// ==============================
async function fetchCarDetails() {
    try {
        const response = await fetch(API_URL);
        if (!response.ok) throw new Error('Voiture introuvable');
        const car = await response.json();
        renderCarDetails(car);
    } catch (error) {
        handleError(carTitle, error.message);
    }
}

// ==============================
// Fonctions de rendu (specs, highlights, gallery)
// ==============================
function renderCarDetails(car) {
    // Titre et image principale
    carTitle.textContent = `${car.year} ${car.make} ${car.model}`;
    mainImg.src = car.image || 'placeholder.jpg';
    mainImg.alt = `${car.make} ${car.model}`;

    // Spécifications
    specsList.innerHTML = '';
    for (const [key, value] of Object.entries(car)) {
        if (['id', 'highlights', 'image', 'gallery'].includes(key)) continue;
        const li = document.createElement('li');
        li.classList.add('list-group-item');
        li.textContent = `${capitalize(key)}: ${value}`;
        specsList.appendChild(li);
    }

    // Points forts
    highlightsDiv.innerHTML = '';
    if (car.highlights?.length) {
        car.highlights.forEach(h => {
            const span = document.createElement('span');
            span.classList.add('badge', 'bg-success', 'me-1');
            span.textContent = h;
            highlightsDiv.appendChild(span);
        });
    }

    // Galerie
    galleryDiv.innerHTML = '';
    if (car.gallery?.length) {
        car.gallery.forEach(url => {
            const img = document.createElement('img');
            img.src = url;
            img.alt = `${car.make} ${car.model} gallery`;
            img.classList.add('img-thumbnail');
            img.style.width = '100px';
            galleryDiv.appendChild(img);
        });
    }
}

// ==============================
// Fonction utilitaire
// ==============================
function capitalize(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}

// ==============================
// Initialisation
// ==============================
document.addEventListener('DOMContentLoaded', fetchCarDetails);
