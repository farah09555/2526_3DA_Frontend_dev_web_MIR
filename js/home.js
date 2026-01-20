import { API_BASE_URL, API_URL } from './config.js';
import { fetchAllCars, createCar, deleteCar } from './api.js';
import { handleError, clearValidation, showErrors, validateCarData } from './utils.js';
import { renderCars } from './dom.js';

let allCars = [];
let carToDeleteId = null;

export async function initHomePage() {
  const carsContainer = document.getElementById('cars-container');
  if (!carsContainer) return; // pas sur index.html

  async function refresh() {
    try {
      allCars = await fetchAllCars(API_URL);
      renderCars(carsContainer, allCars);
    } catch (e) {
      handleError(carsContainer, 'Impossible de charger les voitures : ' + e.message);
    }
  }

  await refresh();

  // ---- Form submit (Partie 5)
  const form = document.getElementById('car-form');
  if (form) {
    form.addEventListener('submit', async (event) => {
      event.preventDefault();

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
        return;
      }

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Sending...';
      }

      const created = await createCar(API_URL, carData);

      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = 'Save';
      }

      if (!created) {
        showErrors(['Failed to create the car (API unreachable / wrong URL / wrong API key).']);
        return;
      }

      const modalEl = document.getElementById('carModal');
      const modalInstance = modalEl ? bootstrap.Modal.getInstance(modalEl) : null;
      if (modalInstance) modalInstance.hide();

      form.reset();
      clearValidation(form);
      await refresh();
    });
  }

  // ---- Delete buttons (Partie 6)
  carsContainer.addEventListener('click', (event) => {
    const btn = event.target.closest('button[data-car-id]');
    if (!btn) return;

    carToDeleteId = btn.dataset.carId;

    const err = document.getElementById('delete-error');
    if (err) {
      err.classList.add('d-none');
      err.textContent = '';
    }

    const modalEl = document.getElementById('confirmDeleteModal');
    const modal = new bootstrap.Modal(modalEl);
    modal.show();
  });

  // Confirm delete
  const confirmDeleteBtn = document.getElementById('confirmDeleteBtn');
  if (confirmDeleteBtn) {
    confirmDeleteBtn.addEventListener('click', async () => {
      if (!carToDeleteId) return;

      const err = document.getElementById('delete-error');
      confirmDeleteBtn.disabled = true;
      confirmDeleteBtn.textContent = 'Deleting...';

      const ok = await deleteCar(API_URL, carToDeleteId);

      confirmDeleteBtn.disabled = false;
      confirmDeleteBtn.textContent = 'Delete';

      if (!ok) {
        if (err) {
          err.textContent = 'Delete failed (API unreachable / wrong URL / wrong API key).';
          err.classList.remove('d-none');
        }
        return;
      }

      const modalEl = document.getElementById('confirmDeleteModal');
      const modalInstance = bootstrap.Modal.getInstance(modalEl);
      if (modalInstance) modalInstance.hide();

      carToDeleteId = null;
      await refresh();
    });
  }
}
