async function analyzeRecipeNutrition(recipesData) {
  // Validate input data
  if (!recipesData || !recipesData.name || !recipesData.ingredients) {
    console.warn('Invalid recipe data provided to analyzeRecipeNutrition');
    return null;
  }

  const recipeData = {
    title: recipesData.name,
    ingredients: recipesData.ingredients.map((ingredient) => 
      `${ingredient.measure} ${ingredient.ingredient}`
    ),
    servings: 2
  };
  
  console.log('Analyzing nutrition for:', recipeData);
  
  try {
    const response = await fetch('https://nutriplan-api.vercel.app/api/nutrition/analyze', {
      method: 'POST',
      headers: {
        'accept': 'application/json',
        'x-api-key': 'GCfTaffY3CcUNP7MRejuPLqEuoKKKZdfafTNTbiS',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(recipeData)
    });
    
    if (!response.ok) {
      console.error(`Nutrition API error: ${response.status} ${response.statusText}`);
      return null;
    }

    const nutritionData = await response.json();
    console.log('Nutrition Analysis:', nutritionData);
    return nutritionData;
    
  } catch (error) {
    console.error('Error analyzing recipe nutrition:', error.message);
    // Return null instead of throwing to allow the app to continue
    return null;
  }
}

async function displayMealDetails(details) {
  if (!details) {
    console.error('No meal details provided');
    return;
  }

  // Fetch nutrition data in the background without blocking UI
  let nutritionData = null;
  
  try {
    // Don't await - let it load in background
    const nutritionPromise = analyzeRecipeNutrition(details);
    
    // Display the UI immediately with loading state
    renderMealDetailsUI(details, null);
    
    // Now wait for nutrition data
    nutritionData = await nutritionPromise;
    
    // Update UI with nutrition data if available
    if (nutritionData) {
      updateNutritionDisplay(nutritionData);
    } else {
      showNutritionPlaceholder();
    }
    
  } catch (error) {
    console.error('Error in displayMealDetails:', error);
    // Still render the UI even if nutrition fails
    renderMealDetailsUI(details, null);
    showNutritionPlaceholder();
  }
}

function renderMealDetailsUI(details, nutritionData) {
  mainContentDetails.innerHTML = `
    <!-- Hero Section -->
    <div class="bg-white rounded-2xl shadow-lg overflow-hidden mb-8">
      <div class="relative h-80 md:h-96">
        <img
          src="${details.thumbnail}"
          alt="${details.name}"
          class="w-full h-full object-cover"
        />
        <div class="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
        <div class="absolute bottom-0 left-0 right-0 p-8">
          <div class="flex items-center gap-3 mb-3">
            <span class="px-3 py-1 bg-emerald-500 text-white text-sm font-semibold rounded-full">
              ${details.category}
            </span>
            <span class="px-3 py-1 bg-blue-500 text-white text-sm font-semibold rounded-full">
              ${details.area}
            </span>
          </div>
          <h1 class="text-3xl md:text-4xl font-bold text-white mb-2">
            ${details.name}
          </h1>
          <div class="flex items-center gap-6 text-white/90">
            <span class="flex items-center gap-2">
              <i class="fa-solid fa-clock"></i>
              <span>30 min</span>
            </span>
            <span class="flex items-center gap-2">
              <i class="fa-solid fa-utensils"></i>
              <span id="hero-servings">4 servings</span>
            </span>
            <span class="flex items-center gap-2">
              <i class="fa-solid fa-fire"></i>
              <span id="hero-calories">Loading...</span>
            </span>
          </div>
        </div>
      </div>
    </div>

    <!-- Action Buttons -->
    <div class="flex flex-wrap gap-3 mb-8">
      <button
        id="log-meal-btn"
        class="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-all"
        data-meal-id="${details.id}"
      >
        <i class="fa-solid fa-clipboard-list"></i>
        <span>Log This Meal</span>
      </button>
    </div>

    <!-- Main Content Grid -->
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <!-- Left Column - Ingredients & Instructions -->
      <div class="lg:col-span-2 space-y-8">
        <!-- Ingredients -->
        <div class="bg-white rounded-2xl shadow-lg p-6">
          <h2 class="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <i class="fa-solid fa-list-check text-emerald-600"></i>
            Ingredients
            <span class="text-sm font-normal text-gray-500 ml-auto">
              ${details.ingredients.length} items
            </span>
          </h2>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
            ${details.ingredients.map((ingredient) => `
              <div class="flex items-center gap-3 p-3 bg-gray-50 rounded-xl hover:bg-emerald-50 transition-colors">
                <input type="checkbox" class="ingredient-checkbox w-5 h-5 text-emerald-600 rounded border-gray-300"/>
                <span class="text-gray-700">
                  <span class="font-medium text-gray-900">${ingredient.measure}</span>
                  ${ingredient.ingredient}
                </span>
              </div>
            `).join("")}
          </div>
        </div>

        <!-- Instructions -->
        <div class="bg-white rounded-2xl shadow-lg p-6">
          <h2 class="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <i class="fa-solid fa-shoe-prints text-emerald-600"></i>
            Instructions
          </h2>
          <div class="space-y-4">
            ${details.instructions.map((instruction, index) => `
              <div class="flex gap-4 p-4 rounded-xl hover:bg-gray-50 transition-colors">
                <div class="w-10 h-10 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold shrink-0">
                  ${index + 1}
                </div>
                <p class="text-gray-700 leading-relaxed pt-2">
                  ${instruction}
                </p>
              </div>
            `).join("")}
          </div>
        </div>

        <!-- Video Section -->
        ${details.youtube ? `
        <div class="bg-white rounded-2xl shadow-lg p-6">
          <h2 class="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <i class="fa-solid fa-video text-red-500"></i>
            Video Tutorial
          </h2>
          <div class="relative aspect-video rounded-xl overflow-hidden bg-gray-100">
            <iframe
              src="https://www.youtube.com/embed/${details.youtube.slice(32)}"
              class="absolute inset-0 w-full h-full"
              frameborder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowfullscreen
            ></iframe>
          </div>
        </div>
        ` : ''}
      </div>

      <!-- Right Column - Nutrition -->
      <div class="space-y-6">
        <!-- Nutrition Facts -->
        <div class="bg-white rounded-2xl shadow-lg p-6 sticky top-24">
          <h2 class="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <i class="fa-solid fa-chart-pie text-emerald-600"></i>
            Nutrition Facts
          </h2>
          <div id="nutrition-facts-container">
            <!-- Loading state initially -->
            <div class="flex items-center justify-center py-8">
              <div class="animate-pulse text-gray-400">
                <i class="fa-solid fa-spinner fa-spin text-2xl"></i>
                <p class="text-sm mt-2">Loading nutrition data...</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
  
  // Setup modal event listeners
  setupMealModalListeners(details);
}

function updateNutritionDisplay(nutritionData) {
  const container = document.getElementById('nutrition-facts-container');
  const heroCalories = document.getElementById('hero-calories');
  
  if (!container || !nutritionData) return;
  
  // Extract nutrition values safely
  const calories = nutritionData.calories || 0;
  const protein = nutritionData.protein || 0;
  const carbs = nutritionData.carbs || nutritionData.carbohydrates || 0;
  const fat = nutritionData.fat || 0;
  const fiber = nutritionData.fiber || 0;
  const sugar = nutritionData.sugar || 0;
  
  // Update hero section
  if (heroCalories) {
    heroCalories.textContent = `${calories} cal/serving`;
  }
  
  // Calculate percentages for progress bars (based on typical 2000 cal diet)
  const proteinPercent = Math.min((protein / 50) * 100, 100);
  const carbsPercent = Math.min((carbs / 300) * 100, 100);
  const fatPercent = Math.min((fat / 65) * 100, 100);
  const fiberPercent = Math.min((fiber / 28) * 100, 100);
  const sugarPercent = Math.min((sugar / 50) * 100, 100);
  
  container.innerHTML = `
    <p class="text-sm text-gray-500 mb-4">Per serving</p>

    <div class="text-center py-4 mb-4 bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl">
      <p class="text-sm text-gray-600">Calories per serving</p>
      <p class="text-4xl font-bold text-emerald-600">${calories}</p>
      <p class="text-xs text-gray-500 mt-1">Total: ${calories} cal</p>
    </div>

    <div class="space-y-4">
      <div class="flex items-center justify-between">
        <div class="flex items-center gap-2">
          <div class="w-3 h-3 rounded-full bg-emerald-500"></div>
          <span class="text-gray-700">Protein</span>
        </div>
        <span class="font-bold text-gray-900">${protein}g</span>
      </div>
      <div class="w-full bg-gray-100 rounded-full h-2">
        <div class="bg-emerald-500 h-2 rounded-full transition-all" style="width: ${proteinPercent}%"></div>
      </div>

      <div class="flex items-center justify-between">
        <div class="flex items-center gap-2">
          <div class="w-3 h-3 rounded-full bg-blue-500"></div>
          <span class="text-gray-700">Carbs</span>
        </div>
        <span class="font-bold text-gray-900">${carbs}g</span>
      </div>
      <div class="w-full bg-gray-100 rounded-full h-2">
        <div class="bg-blue-500 h-2 rounded-full transition-all" style="width: ${carbsPercent}%"></div>
      </div>

      <div class="flex items-center justify-between">
        <div class="flex items-center gap-2">
          <div class="w-3 h-3 rounded-full bg-purple-500"></div>
          <span class="text-gray-700">Fat</span>
        </div>
        <span class="font-bold text-gray-900">${fat}g</span>
      </div>
      <div class="w-full bg-gray-100 rounded-full h-2">
        <div class="bg-purple-500 h-2 rounded-full transition-all" style="width: ${fatPercent}%"></div>
      </div>

      <div class="flex items-center justify-between">
        <div class="flex items-center gap-2">
          <div class="w-3 h-3 rounded-full bg-orange-500"></div>
          <span class="text-gray-700">Fiber</span>
        </div>
        <span class="font-bold text-gray-900">${fiber}g</span>
      </div>
      <div class="w-full bg-gray-100 rounded-full h-2">
        <div class="bg-orange-500 h-2 rounded-full transition-all" style="width: ${fiberPercent}%"></div>
      </div>

      <div class="flex items-center justify-between">
        <div class="flex items-center gap-2">
          <div class="w-3 h-3 rounded-full bg-pink-500"></div>
          <span class="text-gray-700">Sugar</span>
        </div>
        <span class="font-bold text-gray-900">${sugar}g</span>
      </div>
      <div class="w-full bg-gray-100 rounded-full h-2">
        <div class="bg-pink-500 h-2 rounded-full transition-all" style="width: ${sugarPercent}%"></div>
      </div>
    </div>

    <div class="mt-6 pt-6 border-t border-gray-100">
      <h3 class="text-sm font-semibold text-gray-900 mb-3">
        Vitamins & Minerals (% Daily Value)
      </h3>
      <div class="grid grid-cols-2 gap-3 text-sm">
        <div class="flex justify-between">
          <span class="text-gray-600">Vitamin A</span>
          <span class="font-medium">${nutritionData.vitaminA || 'N/A'}</span>
        </div>
        <div class="flex justify-between">
          <span class="text-gray-600">Vitamin C</span>
          <span class="font-medium">${nutritionData.vitaminC || 'N/A'}</span>
        </div>
        <div class="flex justify-between">
          <span class="text-gray-600">Calcium</span>
          <span class="font-medium">${nutritionData.calcium || 'N/A'}</span>
        </div>
        <div class="flex justify-between">
          <span class="text-gray-600">Iron</span>
          <span class="font-medium">${nutritionData.iron || 'N/A'}</span>
        </div>
      </div>
    </div>
  `;
}

function showNutritionPlaceholder() {
  const container = document.getElementById('nutrition-facts-container');
  const heroCalories = document.getElementById('hero-calories');
  
  if (!container) return;
  
  if (heroCalories) {
    heroCalories.textContent = 'Nutrition data unavailable';
  }
  
  container.innerHTML = `
    <div class="text-center py-8">
      <i class="fa-solid fa-triangle-exclamation text-gray-300 text-3xl mb-3"></i>
      <p class="text-sm text-gray-500">Nutrition data temporarily unavailable</p>
      <p class="text-xs text-gray-400 mt-1">Please try again later</p>
    </div>
  `;
}

function setupMealModalListeners(details) {
  const mealModal = document.getElementById("log-meal-modal");
  const modalBtn = document.querySelector("#log-meal-btn");
  const cancelMeal = document.querySelector("#cancel-log-meal");
  const confirmMeal = document.querySelector("#confirm-log-meal");
  
  if (!modalBtn || !cancelMeal || !confirmMeal || !mealModal) return;
  
  // Remove old listeners to prevent duplicates
  const newModalBtn = modalBtn.cloneNode(true);
  const newCancelMeal = cancelMeal.cloneNode(true);
  const newConfirmMeal = confirmMeal.cloneNode(true);
  
  modalBtn.parentNode.replaceChild(newModalBtn, modalBtn);
  cancelMeal.parentNode.replaceChild(newCancelMeal, cancelMeal);
  confirmMeal.parentNode.replaceChild(newConfirmMeal, confirmMeal);
  
  newCancelMeal.addEventListener("click", function() {
    mealModal.classList.add("hidden");
  });
  
  newModalBtn.addEventListener("click", function() {
    mealModal.classList.remove("hidden");
  });

  newConfirmMeal.addEventListener("click", function() {
    const mealToLog = {
      id: details.id,
      name: details.name,
      thumbnail: details.thumbnail,
      category: details.category,
      area: details.area,
    };
    
    const allLoggedItems = JSON.parse(localStorage.getItem("Logged Items")) || [];
    allLoggedItems.push(mealToLog);
    localStorage.setItem("Logged Items", JSON.stringify(allLoggedItems));
    
    mealModal.classList.add("hidden");
    
    Swal.fire({
      icon: "success",
      title: "Meal Logged!",
      text: `${details.name} has been added to your food log`,
      timer: 2000,
      showConfirmButton: false
    });
  });
}

export async function getMealDetails(mealId) {
  try {  
    const response = await fetch(`https://nutriplan-api.vercel.app/api/meals/${mealId}`);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    
    if (!data.result) {
      throw new Error('No meal data returned');
    }
    
    console.log('Meal data:', data);
    await displayMealDetails(data.result);
    
  } catch (error) {
    console.error("Error fetching meal details:", error);
    Swal.fire({
      icon: "error",
      title: "Oops...",
      text: "Could not load meal details. Please try again.",
      footer: `<a href="#">${error.message}</a>`
    });
  }
}