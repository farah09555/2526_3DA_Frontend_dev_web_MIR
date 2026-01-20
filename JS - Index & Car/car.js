// ==============================
// Sélecteurs DOM
// ==============================
const carTitle = document.getElementById('car-title');
const mainImg = document.getElementById('main-img');
const specsList = document.getElementById('car-specs');
const highlightsDiv = document.getElementById('car-highlights');
const galleryDiv = document.getElementById('car-gallery');

// ==============================
// Config API
// ==============================
const API_BASE_URL = 'http://localhost:3000';
const API_KEY = 'ma-super-cle-api-2024';

const carId = new URLSearchParams(window.location.search).get('id');
const API_URL = `${API_BASE_URL}/api/cars/${carId}`;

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
// Gestion d’erreur
// ==============================
function handleError(element, message) {
  element.textContent = `Erreur : ${message}`;
  console.error(message);
}

// ==============================
// Fetch avec clé API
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
// Récupération + rendu
// ==============================
async function fetchCarDetails() {
  try {
    if (!carId) {
      throw new Error("ID manquant dans l'URL");
    }

    const response = await fetchWithAuth(API_URL);
    if (!response.ok) {
      throw new Error(`Voiture introuvable (HTTP ${response.status})`);
    }

    const result = await response.json();
    const car = result.data ?? result;   // prend data si elle existe
    renderCarDetails(car);

  } catch (error) {
    handleError(carTitle, error.message);
  }
}

function renderCarDetails(car) {
  const make = car.make || car.brand || 'Unknown';
  const model = car.model || 'Unknown';
  const year = car.year || '';

  // Titre + image
  carTitle.textContent = `${year} ${make} ${model}`.trim();
  mainImg.src = getCarImageUrl(car);
  mainImg.alt = `${make} ${model}`;

  // Specs
  specsList.innerHTML = '';
  for (const [key, value] of Object.entries(car)) {
    if (['id', 'highlights', 'image', 'imageUrl', 'gallery'].includes(key)) continue;
    const li = document.createElement('li');
    li.classList.add('list-group-item');
    li.textContent = `${capitalize(key)}: ${value}`;
    specsList.appendChild(li);
  }

  // Highlights
  highlightsDiv.innerHTML = '';
  if (Array.isArray(car.highlights) && car.highlights.length > 0) {
    car.highlights.forEach(h => {
      const span = document.createElement('span');
      span.classList.add('badge', 'bg-success', 'me-1');
      span.textContent = h;
      highlightsDiv.appendChild(span);
    });
  } else {
    const span = document.createElement('span');
    span.classList.add('text-muted');
    span.textContent = 'No highlights.';
    highlightsDiv.appendChild(span);
  }

  // Gallery
  galleryDiv.innerHTML = '';
  if (Array.isArray(car.gallery) && car.gallery.length > 0) {
    car.gallery.forEach(url => {
      const img = document.createElement('img');
      img.src = url;
      img.alt = `${make} ${model} gallery`;
      img.classList.add('img-thumbnail');
      img.style.width = '100px';
      galleryDiv.appendChild(img);
    });
  } else {
    const span = document.createElement('span');
    span.classList.add('text-muted');
    span.textContent = 'No gallery.';
    galleryDiv.appendChild(span);
  }
}

function capitalize(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

// ==============================
// Init
// ==============================
document.addEventListener('DOMContentLoaded', fetchCarDetails);
