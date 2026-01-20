import { getCarImageUrl } from './images.js';

export function renderCars(carsContainer, cars) {
  carsContainer.innerHTML = '';

  if (!cars || cars.length === 0) {
    carsContainer.innerHTML = '<p class="text-warning">Aucune voiture ne correspond à votre recherche.</p>';
    return;
  }

  const fragment = document.createDocumentFragment();
  cars.forEach(car => fragment.appendChild(createCarCard(car)));
  carsContainer.appendChild(fragment);
}

export function createCarCard(car) {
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

  card.append(img, cardBody);
  col.appendChild(card);

  return col;
}
