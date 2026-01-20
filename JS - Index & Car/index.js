// ==============================
// Constantes de configuration
// ==============================
const carsContainer = document.getElementById('cars-container');
const filterInput = document.getElementById('filter-brand'); // peut être null
const sortSelect = document.getElementById('sort-year');     // peut être null

// Backend (local ou Render)
const API_BASE_URL = 'http://localhost:3000';
const API_URL = `${API_BASE_URL}/api/cars`;

// Clé API
const API_KEY = 'ma-super-cle-api-2024';

// Stockage des données
let allCars = [];

// Pour suppression
let carToDeleteId = null;
let carToDeleteButton = null;

// ==============================
// Gestion images pour le site web 
// ==============================
const DEFAULT_IMAGES = {
  "ferrari f40": "images/ferrari_f40.jpg",
  "porsche 911": "images/porsche_911.jpg",
  "chevrolet camaro": "images/camaro_1969.jpg",
  "ford mustang": "images/mustang_1967.jpg",
  "ferrari 250 gto": "images/ferrari_250_gto.jpg",
  "mercedes 300sl": "images/mercedes_300sl.jpg"
};

function getCarImageUrl(car) {
  const make = (car.make || car.brand || "").toLowerCase();
  const model = (car.model || "").toLowerCase();

  // Ferrari
  if (make.includes("ferrari") && model.includes("f40")) {
    return "images/ferrari_f40.jpg";
  }
  if (make.includes("ferrari") && model.includes("250")) {
    return "images/ferrari_250_gto.jpg";
  }

  // Porsche
  if (make.includes("porsche") && model.includes("911")) {
    return "images/porsche_911.jpg";
  }

  // Chevrolet
  if (make.includes("chevrolet") && model.includes("camaro")) {
    return "images/camaro_1969.jpg";
  }

  // Ford
  if (make.includes("ford") && model.includes("mustang")) {
    return "images/mustang_1967.jpg";
  }

  // Mercedes
  if (make.includes("mercedes") && model.includes("300")) {
    return "images/mercedes_300sl.jpg";
  }

  // Fallback
  return "images/placeholder.jpg";
}


// ==============================
// Helpers UI erreurs
// ==============================
function handleError(element, message) {
  element.innerHTML = `<p class="text-danger">${message}</p>`;
  console.error(message);
}

// ==============================
// Fetch helper avec clé API
// ==============================
async function fetchWithAuth(url, options = {}) {
  const headers = {
    'Content-Type': 'application/json',
    'x-api-key': API_KEY,
    ...(options.headers || {})
  };
  return fetch(url, { ...options, headers });
}

// ==============================
// Validation helpers (Partie 5)
// ==============================
function isValidUrlOrEmpty(value) {
  if (!value || value.trim() === '') return true;
  try {
    new URL(value);
    return true;
  } catch {
    return false;
  }
}

function clearValidation(form) {
  form.querySelectorAll('.is-invalid').forEach(el => el.classList.remove('is-invalid'));
  const box = document.getElementById('form-errors');
  if (box) {
    box.classList.add('d-none');
    box.textContent = '';
  }
}

function showErrors(errors) {
  const box = document.getElementById('form-errors');
  if (!box) return;
  box.innerHTML = `<ul class="mb-0">${errors.map(e => `<li>${e}</li>`).join('')}</ul>`;
  box.classList.remove('d-none');
}

function validateCarData(data) {
  const errors = [];
  const currentYear = new Date().getFullYear();

  if (!data.brand || data.brand.trim() === '') errors.push('Brand is required.');
  if (!data.model || data.model.trim() === '') errors.push('Model is required.');
  if (!data.color || data.color.trim() === '') errors.push('Color is required.');

  if (!Number.isFinite(data.year)) errors.push('Year must be a number.');
  if (Number.isFinite(data.year) && (data.year < 1900 || data.year > currentYear)) {
    errors.push(`Year must be between 1900 and ${currentYear}.`);
  }

  if (!Number.isFinite(data.price)) errors.push('Price must be a number.');
  if (Number.isFinite(data.price) && data.price < 0) errors.push('Price must be >= 0.');

  if (!Number.isFinite(data.mileage)) errors.push('Mileage must be a number.');
  if (Number.isFinite(data.mileage) && data.mileage < 0) errors.push('Mileage must be >= 0.');

  if (!isValidUrlOrEmpty(data.imageUrl)) errors.push('Image URL must be a valid URL or empty.');

  return { isValid: errors.length === 0, errors };
}

// ==============================
// GET - récupérer toutes les voitures (SAFE parsing)
// ==============================
async function fetchAllCars() {
  try {
    const response = await fetchWithAuth(API_URL);
    if (!response.ok) throw new Error('HTTP ' + response.status);

    const result = await response.json();
    console.log('API result:', result);

    // Supporte: []  OU {cars:[]} OU {data:[]}
    const cars = Array.isArray(result) ? result : (result.cars || result.data || []);
    allCars = cars;

    renderCars(allCars);
  } catch (error) {
    handleError(carsContainer, 'Impossible de charger les voitures : ' + error.message);
  }
}

// ==============================
// POST - créer une voiture (Partie 5)
// ==============================
async function createCar(carData) {
  try {
    const response = await fetchWithAuth(API_URL, {
      method: 'POST',
      body: JSON.stringify(carData)
    });

    if (!response.ok) throw new Error('HTTP ' + response.status);
    return await response.json();
  } catch (error) {
    console.error('Create car failed:', error);
    return null;
  }
}

// ==============================
// DELETE - supprimer une voiture (Partie 6)
// ==============================
async function deleteCar(carId) {
  try {
    const response = await fetchWithAuth(`${API_URL}/${carId}`, {
      method: 'DELETE'
    });

    if (response.status === 204) return true;

    if (!response.ok) {
      if (response.status === 404) return true; // déjà supprimée
      throw new Error('HTTP ' + response.status);
    }

    return true;
  } catch (error) {
    console.error('Delete car failed:', error);
    return false;
  }
}

// ==============================
// DOM - créer une carte (FIXED)
// ==============================
function createCarCard(car) {
  const col = document.createElement('div');
  col.classList.add('col-md-4', 'mb-4');

  const card = document.createElement('div');
  card.classList.add('card', 'h-100');

  const img = document.createElement('img');
  img.src = getCarImageUrl(car);
  img.alt = `${car.make || car.brand || ''} ${car.model || ''}`.trim();
  img.classList.add('card-img-top');

  const cardBody = document.createElement('div');
  cardBody.classList.add('card-body');

  const title = document.createElement('h5');
  title.classList.add('card-title');
  const make = car.make || car.brand || '';
  title.textContent = `${car.year} ${make} ${car.model}`.trim();

  const desc = document.createElement('p');
  desc.classList.add('card-text');
  desc.textContent = car.highlights?.join(', ') || car.description || 'Pas de description';

  const actions = document.createElement('div');
  actions.classList.add('d-flex', 'gap-2', 'flex-wrap');

  const link = document.createElement('a');
  link.href = `car.html?id=${car.id}`;
  link.classList.add('btn', 'btn-primary', 'btn-sm');
  link.textContent = 'See more';

  const deleteButton = document.createElement('button');
  deleteButton.type = 'button';
  deleteButton.classList.add('btn', 'btn-outline-danger', 'btn-sm', 'btn-delete');
  deleteButton.textContent = 'Delete';
  deleteButton.dataset.carId = car.id;

  actions.append(link, deleteButton);
  cardBody.append(title, desc, actions);

  // ✅ structure correcte
  card.append(img, cardBody);
  col.appendChild(card);

  return col;
}

// ==============================
// DOM - rendu
// ==============================
function renderCars(cars) {
  carsContainer.innerHTML = '';
  if (!cars || cars.length === 0) {
    carsContainer.innerHTML = '<p class="text-warning">Aucune voiture ne correspond à votre recherche.</p>';
    return;
  }
  const fragment = document.createDocumentFragment();
  cars.forEach(car => fragment.appendChild(createCarCard(car)));
  carsContainer.appendChild(fragment);
}

// ==============================
// Tri/Filtre (si inputs présents)
// ==============================
function applyFilter() {
  if (!filterInput) return;
  const filterValue = filterInput.value.toLowerCase();
  const filtered = allCars.filter(car => (car.make || car.brand || '').toLowerCase().includes(filterValue));
  renderCars(filtered);
}

function applySort() {
  const sorted = [...allCars].sort((a, b) => (a.year || 0) - (b.year || 0));
  renderCars(sorted);
}

// ==============================
// Partie 5 - Submit form
// ==============================
async function handleFormSubmit(event) {
  event.preventDefault();

  const form = event.target;
  const submitBtn = document.getElementById('submit-btn');
  clearValidation(form);

  const formData = new FormData(form);
  const carData = Object.fromEntries(formData);

  carData.year = Number.parseInt(carData.year, 10);
  carData.price = Number.parseFloat(carData.price);
  carData.mileage = Number.parseInt(carData.mileage, 10);

  const validation = validateCarData(carData);
  if (!validation.isValid) {
    showErrors(validation.errors);
    ['brand','model','year','color','price','mileage','imageUrl'].forEach(id => {
      const el = document.getElementById(id);
      if (el && !el.checkValidity()) el.classList.add('is-invalid');
    });
    return;
  }

  if (submitBtn) {
    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending...';
  }

  const newCar = await createCar(carData);

  if (submitBtn) {
    submitBtn.disabled = false;
    submitBtn.textContent = 'Save';
  }

  if (newCar) {
    const modalEl = document.getElementById('carModal');
    const modalInstance = bootstrap.Modal.getInstance(modalEl);
    if (modalInstance) modalInstance.hide();

    form.reset();
    clearValidation(form);

    await fetchAllCars();
  } else {
    showErrors(['Failed to create the car (API unreachable / wrong URL / wrong API key).']);
  }
}

// ==============================
// Partie 6 - Event delegation + modal confirm
// ==============================
function openDeleteModal(carId, buttonEl) {
  carToDeleteId = carId;
  carToDeleteButton = buttonEl;

  const err = document.getElementById('delete-error');
  if (err) {
    err.classList.add('d-none');
    err.textContent = '';
  }

  const modalEl = document.getElementById('confirmDeleteModal');
  const modal = new bootstrap.Modal(modalEl);
  modal.show();
}

async function confirmDelete() {
  const err = document.getElementById('delete-error');
  const confirmBtn = document.getElementById('confirmDeleteBtn');

  if (!carToDeleteId) return;

  if (confirmBtn) {
    confirmBtn.disabled = true;
    confirmBtn.textContent = 'Deleting...';
  }

  const success = await deleteCar(carToDeleteId);

  if (confirmBtn) {
    confirmBtn.disabled = false;
    confirmBtn.textContent = 'Delete';
  }

  if (!success) {
    if (err) {
      err.textContent = 'Delete failed (API unreachable / wrong URL / wrong API key).';
      err.classList.remove('d-none');
    }
    return;
  }

  const modalEl = document.getElementById('confirmDeleteModal');
  const modalInstance = bootstrap.Modal.getInstance(modalEl);
  if (modalInstance) modalInstance.hide();

  await fetchAllCars();

  carToDeleteId = null;
  carToDeleteButton = null;
}

// ==============================
// Initialisation
// ==============================
document.addEventListener('DOMContentLoaded', () => {
  fetchAllCars();

  if (filterInput) filterInput.addEventListener('input', applyFilter);
  if (sortSelect) sortSelect.addEventListener('change', applySort);

  const form = document.getElementById('car-form');
  if (form) form.addEventListener('submit', handleFormSubmit);

  carsContainer.addEventListener('click', (event) => {
    const btn = event.target.closest('button[data-car-id]');
    if (!btn) return;

    const carId = btn.dataset.carId;
    openDeleteModal(carId, btn);
  });

  const confirmDeleteBtn = document.getElementById('confirmDeleteBtn');
  if (confirmDeleteBtn) confirmDeleteBtn.addEventListener('click', confirmDelete);
});
