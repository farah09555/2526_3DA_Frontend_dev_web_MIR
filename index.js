// ==============================
// Constantes de configuration
// ==============================
const carsContainer = document.getElementById('cars-container');
const API_URL = 'https://ton-backend-url/api/cars'; // remplace par ton URL
const filterInput = document.getElementById('filter-brand'); // input pour filtrer par marque
const sortSelect = document.getElementById('sort-year'); // select pour trier par année

// Stockage des données pour filtres et tris
let allCars = [];

// ==============================
// Gestion des erreurs
// ==============================
function handleError(element, message) {
    element.innerHTML = `<p class="text-danger">${message}</p>`;
    console.error(message);
}

// ==============================
// Fonction de récupération des données
// ==============================
async function fetchAllCars() {
    try {
        const response = await fetch(API_URL);
        if (!response.ok) throw new Error('Erreur HTTP: ' + response.status);
        const cars = await response.json();
        allCars = cars; // sauvegarde pour filtres/tris
        renderCars(allCars);
    } catch (error) {
        handleError(carsContainer, 'Impossible de charger les voitures : ' + error.message);
    }
}

// ==============================
// Fonction de création d'une carte HTML
// ==============================
function createCarCard(car) {
    const col = document.createElement('div');
    col.classList.add('col-md-4', 'mb-4');

    const card = document.createElement('div');
    card.classList.add('card', 'h-100');

    const img = document.createElement('img');
    img.src = car.image || 'placeholder.jpg';
    img.alt = `${car.make} ${car.model}`;
    img.classList.add('card-img-top');

    const cardBody = document.createElement('div');
    cardBody.classList.add('card-body');

    const title = document.createElement('h5');
    title.classList.add('card-title');
    title.textContent = `${car.year} ${car.make} ${car.model}`;

    const desc = document.createElement('p');
    desc.classList.add('card-text');
    desc.textContent = car.highlights?.join(', ') || 'Pas de description';

    const link = document.createElement('a');
    link.href = `car.html?id=${car.id}`;
    link.classList.add('btn', 'btn-primary');
    link.textContent = 'See more';

    cardBody.append(title, desc, link);
    card.append(img, cardBody);
    col.appendChild(card);

    return col;
}

// ==============================
// Fonction de rendu de toutes les cartes
// ==============================
function renderCars(cars) {
    carsContainer.innerHTML = '';
    if (cars.length === 0) {
        carsContainer.innerHTML = '<p class="text-warning">Aucune voiture ne correspond à votre recherche.</p>';
        return;
    }
    const fragment = document.createDocumentFragment();
    cars.forEach(car => fragment.appendChild(createCarCard(car)));
    carsContainer.appendChild(fragment);
}

// ==============================
// Fonctions filtres et tri
// ==============================
function applyFilter() {
    const filterValue = filterInput.value.toLowerCase();
    const filteredCars = allCars.filter(car => car.make.toLowerCase().includes(filterValue));
    renderCars(filteredCars);
}

function applySort() {
    const sortedCars = [...allCars].sort((a, b) => a.year - b.year);
    renderCars(sortedCars);
}

// ==============================
// Initialisation (DOMContentLoaded)
// ==============================
document.addEventListener('DOMContentLoaded', () => {
    fetchAllCars();

    if (filterInput) {
        filterInput.addEventListener('input', applyFilter);
    }

    if (sortSelect) {
        sortSelect.addEventListener('change', applySort);
    }
});
