export function handleError(element, message) {
  element.innerHTML = `<p class="text-danger">${message}</p>`;
  console.error(message);
}

export function isValidUrlOrEmpty(value) {
  if (!value || value.trim() === '') return true;
  try {
    new URL(value);
    return true;
  } catch {
    return false;
  }
}

export function clearValidation(form) {
  form.querySelectorAll('.is-invalid').forEach(el => el.classList.remove('is-invalid'));
  const box = document.getElementById('form-errors');
  if (box) {
    box.classList.add('d-none');
    box.textContent = '';
  }
}

export function showErrors(errors) {
  const box = document.getElementById('form-errors');
  if (!box) return;
  box.innerHTML = `<ul class="mb-0">${errors.map(e => `<li>${e}</li>`).join('')}</ul>`;
  box.classList.remove('d-none');
}

export function validateCarData(data) {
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

export function capitalize(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}
