const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const results = document.getElementById('results');

searchBtn.addEventListener('click', searchRecipe);
searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        searchRecipe();
    }
});

async function searchRecipe() {
    const dishName = searchInput.value.trim();
    
    if (!dishName) {
        results.innerHTML = '<p class="message">Please enter a dish name</p>';
        return;
    }
    
    results.innerHTML = '<p class="message">Searching...</p>';
    
    try {
        const response = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${dishName}`);
        const data = await response.json();
        
        if (data.meals) {
            displayRecipes(data.meals);
        } else {
            results.innerHTML = '<p class="message">No recipes found. Try another dish!</p>';
        }
    } catch (error) {
        results.innerHTML = '<p class="message">Error fetching recipes. Please try again.</p>';
        console.error('Error:', error);
    }
}

function displayRecipes(meals) {
    results.innerHTML = '';
    
    meals.forEach(meal => {
        const ingredients = getIngredients(meal);
        
        const recipeCard = document.createElement('div');
        recipeCard.className = 'recipe-card';
        
        recipeCard.innerHTML = `
            <img src="${meal.strMealThumb}" alt="${meal.strMeal}">
            <div class="recipe-info">
                <h2>${meal.strMeal}</h2>
                <div>
                    <span class="category">${meal.strCategory}</span>
                    <span class="area">${meal.strArea}</span>
                </div>
                <div class="ingredients">
                    <h3>Ingredients:</h3>
                    <ul>
                        ${ingredients.map(ing => `<li>• ${ing}</li>`).join('')}
                    </ul>
                </div>
                <div class="instructions">
                    <h3>Instructions:</h3>
                    <p>${meal.strInstructions.substring(0, 200)}...</p>
                </div>
            </div>
        `;
        
        results.appendChild(recipeCard);
    });
}

function getIngredients(meal) {
    const ingredients = [];
    for (let i = 1; i <= 20; i++) {
        const ingredient = meal[`strIngredient${i}`];
        const measure = meal[`strMeasure${i}`];
        
        if (ingredient && ingredient.trim()) {
            ingredients.push(`${measure} ${ingredient}`);
        }
    }
    return ingredients;
}
