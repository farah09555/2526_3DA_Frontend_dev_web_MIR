import { API_BASE_URL } from './config.js';
import { fetchCarById } from './api.js';
import { getCarImageUrl } from './images.js';
import { capitalize } from './utils.js';

function handleError(element, message) {
  element.textContent = `Erreur : ${message}`;
  console.error(message);
}

export async function initCarDetailsPage() {
  const carTitle = document.getElementById('car-title');
  const mainImg = document.getElementById('main-img');
  const specsList = document.getElementById('car-specs');
  const highlightsDiv = document.getElementById('car-highlights');
  const galleryDiv = document.getElementById('car-gallery');

  if (!carTitle || !mainImg || !specsList || !highlightsDiv || !galleryDiv) return;

  const carId = new URLSearchParams(window.location.search).get('id');

  try {
    if (!carId) throw new Error("ID manquant dans l'URL");

    const car = await fetchCarById(API_BASE_URL, carId);

    const make = car.make || car.brand || 'Unknown';
    const model = car.model || 'Unknown';
    const year = car.year || '';

    carTitle.textContent = `${year} ${make} ${model}`.trim();
    mainImg.src = getCarImageUrl(car);
    mainImg.alt = `${make} ${model}`;

    specsList.innerHTML = '';
    for (const [key, value] of Object.entries(car)) {
      if (['id', 'highlights', 'image', 'imageUrl', 'gallery'].includes(key)) continue;
      const li = document.createElement('li');
      li.classList.add('list-group-item');
      li.textContent = `${capitalize(key)}: ${value}`;
      specsList.appendChild(li);
    }

    highlightsDiv.innerHTML = '';
    if (Array.isArray(car.highlights) && car.highlights.length > 0) {
      car.highlights.forEach(h => {
        const span = document.createElement('span');
        span.classList.add('badge', 'bg-success', 'me-1');
        span.textContent = h;
        highlightsDiv.appendChild(span);
      });
    } else {
      highlightsDiv.innerHTML = '<span class="text-muted">No highlights.</span>';
    }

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
      galleryDiv.innerHTML = '<span class="text-muted">No gallery.</span>';
    }
  } catch (e) {
    handleError(carTitle, e.message);
  }
}
