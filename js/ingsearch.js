// database of recipes with ingredients
const mockRecipes = [
  {
    title: "Creamy Tomato Pasta",
    time: "60 min",
    rating: "4.5",
    image: "images/img_fd77ef06.jpg",
    file: "creamytomatopasta.html",
    ingredients: ["tomato", "pasta", "garlic", "olive oil", "parmesan", "cream"]
  },
  {
    title: "Vegetable Biryani",
    time: "45 min",
    rating: "4.2",
    image: "images/img_1f6600f7.jpg",
    file: "vegetablebiryani.html",
    ingredients: ["rice", "vegetable", "spices", "onion", "carrot"]
  },
  {
    title: "Pasta Carbonara",
    time: "30 min",
    rating: "4.8",
    image: "images/img_c13ac741.jpg",
    file: "pastacarbonara.html",
    ingredients: ["pasta", "egg", "parmesan", "bacon", "black pepper"]
  },
  {
    title: "Grilled Salmon",
    time: "25 min",
    rating: "4.6",
    image: "images/img_3bc41b19.jpg",
    file: "grilledsalmon.html",
    ingredients: ["salmon", "lemon", "asparagus", "olive oil"]
  },
  {
    title: "Tofu Stir-Fry",
    time: "35 min",
    rating: "4.3",
    image: "images/img_7679897f.jpg",
    file: "tofustirfry.html",
    ingredients: ["tofu", "vegetable", "soy sauce", "garlic", "ginger"]
  },
  {
    title: "Beef Tacos",
    time: "40 min",
    rating: "4.7",
    image: "images/img_7821440d.jpg",
    file: "beeftacos.html",
    ingredients: ["beef", "taco", "lettuce", "cheese", "salsa", "onion"]
  },
  {
    title: "Mushroom Risotto",
    time: "50 min",
    rating: "4.4",
    image: "images/img_576ff009.jpg",
    file: "mushroomrisotto.html",
    ingredients: ["mushroom", "rice", "parmesan", "broth", "onion"]
  },
  {
    title: "Shrimp Scampi",
    time: "20 min",
    rating: "4.9",
    image: "images/img_edc8874e.jpg",
    file: "shrimpscampi.html",
    ingredients: ["shrimp", "garlic", "butter", "lemon", "pasta"]
  },
  {
    title: "Lentil Soup",
    time: "55 min",
    rating: "4.1",
    image: "images/img_561f7c88.jpg",
    file: "lentilsoup.html",
    ingredients: ["lentil", "carrot", "celery", "onion", "broth"]
  },
  {
    title: "Pork Dumplings",
    time: "30 min",
    rating: "4.0",
    image: "images/img_d9302279.jpg",
    file: "porkdumplings.html",
    ingredients: ["pork", "cabbage", "wrapper", "soy sauce", "ginger"]
  }
];

document.addEventListener('DOMContentLoaded', () => {
  const searchForm = document.getElementById('searchForm');
  const ingredientsInput = document.getElementById('ingredientsInput');
  const searchResults = document.getElementById('searchResults');

  searchForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Process search query
    const query = ingredientsInput.value.trim().toLowerCase();
    
    if (!query) {
      searchResults.innerHTML = '<p class="text-muted fs-5 mt-4">Please enter some ingredients or a recipe name.</p>';
      return;
    }

    // Split query by commas in case user typed multiple ingredients
    const terms = query.split(',').map(term => term.trim()).filter(term => term.length > 0);

    // Filter recipes based on ingredients or title matching
    const matchedRecipes = mockRecipes.filter(recipe => {
      const titleLower = recipe.title.toLowerCase();
      
      // Match if any of the search terms match the title OR any of the recipe's ingredients
      return terms.some(term => {
        if (titleLower.includes(term)) return true;
        return recipe.ingredients.some(ing => ing.toLowerCase().includes(term));
      });
    });

    displayResults(matchedRecipes);
  });

  function displayResults(recipes) {
    if (recipes.length === 0) {
      searchResults.innerHTML = '<p class="text-muted fs-5 mt-4">No recipes found matching those ingredients.</p>';
      return;
    }

    let html = '<h3 class="section-title mb-4">Search Results</h3>';
    html += '<div class="row row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-lg-5 g-4">';

    recipes.forEach(recipe => {
      html += `
        <div class="col">
          <div class="card border-0 bg-transparent h-100">
            <a href="${recipe.file}">
              <img src="${recipe.image}" class="card-img-top recipe-card-img" alt="${recipe.title}" style="height: 160px; object-fit: cover; border-radius: 8px; margin-bottom: 8px;">
            </a>
            <div class="card-body px-0 py-2">
              <h5 class="recipe-title" style="font-size: 16.8px; font-weight: 600; color: #1a1a1a; margin-bottom: 1.6px;">${recipe.title}</h5>
              <p class="recipe-subtitle" style="font-size: 13.6px; color: #a86c67; margin-bottom: 0;">${recipe.time} &middot; ${recipe.rating}</p>
            </div>
          </div>
        </div>
      `;
    });

    html += '</div>';
    searchResults.innerHTML = html;
  }
});
