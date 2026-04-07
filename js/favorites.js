// js/favorites.js

function addToFavorites(id, title, image, subtitle) {
  // Get existing favorites from localStore
  let favorites = JSON.parse(localStorage.getItem('recipeFavorites')) || [];
  
  // Check if already exists in favvo
  const exists = favorites.some(recipe => recipe.id === id);
  if (!exists) {
    favorites.push({ id, title, image, subtitle });
    localStorage.setItem('recipeFavorites', JSON.stringify(favorites));
  }
  
  // Redirects to favv
  window.location.href = 'favorites.html';
}

function getFavorites() {
  return JSON.parse(localStorage.getItem('recipeFavorites')) || [];
}

function removeFavorite(id) {
  let favorites = getFavorites();
  favorites = favorites.filter(recipe => recipe.id !== id);
  localStorage.setItem('recipeFavorites', JSON.stringify(favorites));
  renderFavorites();
}

function renderFavorites() {
  const container = document.getElementById('favorites-container');
  if (!container) return; 
  
  const favorites = getFavorites();
  
  if (favorites.length === 0) {
    container.innerHTML = '<p class="text-center text-muted col-12 my-5">No favorite recipes yet. Go add some!</p>';
    return;
  }
  
  container.innerHTML = '';
  favorites.forEach(recipe => {
    const row = document.createElement('div');
    row.className = 'col-12 mb-4';
    row.innerHTML = `
      <div class="favorite-list-item d-flex align-items-center justify-content-between">
        <div class="d-flex align-items-center gap-4">
          <img src="${recipe.image}" alt="${recipe.title}" class="favorite-list-img">
          <div>
            <h5 class="favorite-list-title mb-1">${recipe.title}</h5>
            <p class="favorite-list-subtitle mb-0">${recipe.subtitle}</p>
          </div>
        </div>
        <button onclick="removeFavorite('${recipe.id}')" class="btn remove-list-btn">
          <i class="fa-regular fa-trash-can me-2"></i> Remove
        </button>
      </div>
    `;
    container.appendChild(row);
  });
}

document.addEventListener('DOMContentLoaded', () => {
  renderFavorites();
});
