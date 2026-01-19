import { displayLogs } from "./FoodLog.js";

const allAreas = document.querySelectorAll("#areas");
const allCategories = document.querySelectorAll("#categories-grid");
const categoryShape=document.querySelector("#category-shape");
const recipesGrid=document.querySelector("#recipes-grid");
const inputSearch=document.querySelector("#search-input");
const mealsNav=document.querySelector("#mealsNav");
const productsNav=document.querySelector("#productsNav");
const foodLogNav=document.querySelector("#foodLogNav");
const mealSection=document.querySelector("#mealsRecipes");
const mealDetailsSection=document.querySelector("#meal-details");
const productSection=document.querySelector("#products-section");
const foodlogSection=document.querySelector("#foodlog-section");
const eraesCat=document.querySelector("#meal-categories-section button");
let catArray=[];
const recipesCount=document.getElementById("recipes-count");
recipesCount.innerText= `Showing 25 recipes`;
const navLinks = document.querySelectorAll('.nav-link')
const backButton = document.getElementById("back-to-meals-btn");
const mainContentDetails = document.getElementById("mainContentDetails");
const viewAllCategories = document.getElementById("view-allCategories-btn");
const viewAllAreas = document.getElementById("view-allAreas-btn");
const allLoggedItems = JSON.parse(localStorage.getItem("Logged Items")) || [];

navLinks.forEach(link => {
  link.addEventListener('click', () => {
    navLinks.forEach(nav => nav.classList.remove('bg-emerald-50', 'text-emerald-700'));
    link.classList.add('bg-emerald-50', 'text-emerald-700');
  });
});


allAreas.forEach(area => {
  area.addEventListener('click', (e) => {
    console.log(e);
    
    e.srcElement.classList.add('bg-emerald-600', 'text-white');
    e.srcElement.classList.remove('bg-gray-100', 'text-gray-700');
    viewAllAreas.classList.remove('bg-emerald-600', 'text-white');
    
    
  })  


})






mealsNav.addEventListener('click',()=>{
    mealSection.classList.remove('hidden');
    mealDetailsSection.classList.add('hidden');
    productSection.classList.add('hidden');
    foodlogSection.classList.add('hidden');
})
productsNav.addEventListener('click',()=>{
    productSection.classList.remove('hidden');
    mealSection.classList.add('hidden');
    mealDetailsSection.classList.add('hidden');
    foodlogSection.classList.add('hidden');
})
foodLogNav.addEventListener('click',()=>{
    foodlogSection.classList.remove('hidden');
    mealSection.classList.add('hidden');
    mealDetailsSection.classList.add('hidden');
    productSection.classList.add('hidden');
})


export async function getAllEreas() {
    try {
  const response = await fetch("https://nutriplan-api.vercel.app/api/meals/areas");
  const data = await response.json();

  return data 
  // displayarea(areaResults) 
}
catch (error) {
    console.error("Error fetching areas:" , error);
    return null
  }
}

export function displayarea(data){
  
  const areaResults=data.results;
  if (areaResults) {
    console.log(data);
  
  
   areaResults.forEach((area) => {
    allAreas[0].innerHTML += `
                    <button
              class="px-4 py-2 bg-gray-100 text-gray-700 rounded-full font-medium text-sm whitespace-nowrap hover:bg-gray-200 transition-all"
            >
            ${area.name}
            </button>`;
  });
}
}

export async function getAllCategories() {
    try {
  const response = await fetch("https://nutriplan-api.vercel.app/api/meals/categories");
  const data = await response.json();
  console.log(data.results);
  return data
// displaycategories(categoryResults)

}
catch (error) {
    console.error("Error fetching categories:" , error);
    return null
  }
}
export function displaycategories(data){
  
  const categoryResults=data.results;
  if (categoryResults) {
    console.log(data);
  
    categoryResults.forEach((category) => {
        let shape="";
        let bgColor="";
        let iColor="";
        if(category.name==="Beef"){
            shape="fa-drumstick-bite";
            bgColor="from-red-50 to-red-50";
            iColor="from-red-400 to-red-500";
        }else if(category.name==="Chicken"){
            shape="fa-bone";
            bgColor="from-yellow-50 to-yellow-50";
            iColor="from-yellow-400 to-yellow-500";
        }else if(category.name==="Dessert"){
            shape="fa-ice-cream";
            bgColor="from-rose-50 to-rose-50";
            iColor="from-pink-400 to-pink-500";
        }else if(category.name==="Lamb"){
            shape="fa-carrot";
            bgColor="from-orange-50 to-orange-50";
            iColor="from-orange-400 to-orange-500";
        }else if(category.name==="Pasta"){
            shape="fa-bowl-food";
            bgColor="from-yellow-50 to-yellow-50";
            iColor="from-yellow-400 to-yellow-500"
        }else if(category.name==="Seafood"){
            shape="fa-fish";
            bgColor="from-blue-50 to-blue-50";
            iColor="from-blue-400 to-blue-500";
        }else if(category.name==="Vegan"){
            shape="fa-seedling";
            bgColor="from-green-50 to-green-50";
            iColor="from-emerald-400 to-emerald-500";
        }else if(category.name==="Vegetarian"){
            shape="fa-leaf";
            bgColor="from-green-50 to-green-50";
            iColor="from-emerald-400 to-emerald-500";
        }else if(category.name==="Pork"){
            shape="fa-bacon";
            bgColor="from-yellow-50 to-yellow-50";
            iColor="from-yellow-400 to-yellow-500";
        }else if(category.name==="Miscellaneous"){
            shape="fa-bacon";
            bgColor="from-yellow-50 to-yellow-50";
            iColor="from-yellow-400 to-yellow-500";
        }else
            {
            shape="fa-utensils";
            bgColor="from-gray-50 to-gray-50";
            iColor="from-gray-400 to-gray-500";
        }
         allCategories[0].innerHTML += `
                    <div
                  class="category-card bg-gradient-to-br ${bgColor} rounded-xl p-3 border border-gray-200 hover:border-gray-300 hover:shadow-md cursor-pointer transition-all group"
                  data-category="Beef"
                >
                  <div class="flex items-center gap-2.5">
                    <div
                      class="text-white w-9 h-9 bg-gradient-to-br ${iColor} rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform shadow-sm"
                    >
                      <i class="fa-solid ${shape}"></i>
                    </div>
                    <div>
                      <h3 class="text-sm font-bold text-gray-900">${category.name}</h3>
                    </div>
                  </div>
                </div>
            `;
        });
    }else{
        console.log("no data");
    }
}

export async function getMeals() {
    try {
    const response = await fetch("https://nutriplan-api.vercel.app/api/meals/random?count=100");
    const data = await response.json();
    return data
    // displayMeals(data.results);
}
catch (error) {
    // console.error("Error fetching areas:" , error);
    Swal.fire({
  icon: "error",
  title: "Oops...",
  text: "Something went wrong!",
  footer: '<a href="#">Why do I have this issue?</a>'
});
  }
}
export async function displayMeals(data){
  // console.log(mealsResults);
  console.log(data);
  
  const mealsResults=data.results;
  if (mealsResults) {
recipesGrid.innerHTML="";
for(let i=0;i<mealsResults.length ;i++){
  if(i< 25){
recipesGrid.innerHTML += `
            <div
              class="recipe-card bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer group"
              data-meal-id="${mealsResults[i]?mealsResults[i].id:""}"
            >
              <div class="relative h-48 overflow-hidden">
                <img
                  class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  src="${mealsResults && mealsResults[i] && mealsResults[i].thumbnail ? mealsResults[i].thumbnail : 'placeholder.jpg'}"}"
                  alt="Teriyaki Chicken Casserole"
                  loading="lazy"
                />
                <div class="absolute bottom-3 left-3 flex gap-2">
                  <span
                    class="px-2 cat py-1 bg-white/90 backdrop-blur-sm text-xs font-semibold rounded-full text-gray-700"
                  >
                    ${mealsResults[i] && mealsResults[i].category ? mealsResults[i].category : 'N/A'}
                  </span>
                  <span
                    class="px-2 area py-1 bg-emerald-500 text-xs font-semibold rounded-full text-white"
                  >
                    ${mealsResults[i] && mealsResults[i].area ? mealsResults[i].area : 'N/A'}
                  </span>
                </div>
              </div>
              <div class="p-4">
                <h3
                  class="text-base font-bold text-gray-900 mb-1 group-hover:text-emerald-600 transition-colors line-clamp-1"
                >
                    ${mealsResults[i] && mealsResults[i].name ? mealsResults[i].name : 'N/A'}
                </h3>
                <p class="text-xs text-gray-600 mb-3 line-clamp-2">
                    ${mealsResults[i] && mealsResults[i].instructions ? mealsResults[i].instructions : 'N/A'}
                </p>
                <div class="flex items-center justify-between text-xs">
                  <span class="font-semibold cat text-gray-900">
                    <i class="fa-solid fa-utensils text-emerald-600 mr-1"></i>
                    ${mealsResults[i] && mealsResults[i].category ? mealsResults[i].category : 'N/A'}
                  </span>
                  <span class="font-semibold text-gray-500">
                    <i class="fa-solid fa-globe text-blue-500 mr-1"></i>
                    ${mealsResults[i] && mealsResults[i].area ? mealsResults[i].area : 'N/A'}
                  </span>
                </div>
              </div>
            </div>
`
  }
}
}
else{
    Swal.fire({
  icon: "error",
  title: "fetch error",
  text: "Please reload the page or try the same action again",
  footer: '<a href="#">Request failed with status code 429</a>'
});
}
}

async function searchMeals(){
    const response = await fetch(`https://nutriplan-api.vercel.app/api/meals/search?q=${inputSearch.value}`);
    const data = await response.json();
    // console.log(data);
    displayMeals(data);
    recipesCount.innerText= `Showing ${data.results.length} recipes`;

}
inputSearch.addEventListener("input",function(){
    searchMeals();

})
// inputSearch.addEventListener("input",function(){
//     const searchTerm=inputSearch.value.toLowerCase();
//     const recipeCards=document.querySelectorAll(".recipe-card");
//     recipeCards.forEach((recipeCard)=>{
//         // console.log(recipeCard);
//         const recipeName=recipeCard.querySelector("h3").textContent.toLowerCase();
//         const recipeCat=recipeCard.querySelector(".cat").textContent.toLowerCase();
//         const recipeArea=recipeCard.querySelector(".area").textContent.toLowerCase();
        
//         if(recipeName.includes(searchTerm) || recipeCat.includes(searchTerm) || recipeArea.includes(searchTerm)){
//             recipeCard.style.display="block";
//         }else{
//             recipeCard.style.display="none";
//         }
//     })
// })

// allEreas.forEach((erea) => {
//     erea.addEventListener("click", function (e) {
//         const selectedArea = e.target.textContent;
//         filterByCategory("", selectedArea);
//     });
// });



allCategories.forEach((category) => {
    category.addEventListener("click", function (e) {
        const selectedCategory = e.target.textContent;        
        filterByCategory(selectedCategory);
    });
});
// eraesCat.addEventListener("click",function(e){
//     const selectedCategory = '';
//     filterByCategory(selectedCategory,"");
// });
async function filterByCategory(selectedCategory){
    try{
        
const response = await fetch(`https://nutriplan-api.vercel.app/api/meals/filter?category=${selectedCategory}`);
    const data = await response.json();
    console.log(data);

    displayMeals(data);
    recipesCount.innerText= `Showing ${data.results.length} recipes`;

}
catch (error) {
    // console.error("Error fetching areas:" , error);
  }

}


async function analyzeRecipeNutrition(recipesData) {
  console.log(recipesData);
  
  
  const recipeData = {
    title: `${recipesData.name}`,
    ingredients: [
      `${recipesData.ingredients.map((ingredient) => `${ingredient.measure} ${ingredient.ingredient}`)}`,
    ],
    servings: 2
  };
  console.log(recipeData);
  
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
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const nutritionData = await response.json();
    console.log('Nutrition Analysis:', nutritionData);
    return nutritionData;
  } catch (error) {
    console.error('Error analyzing recipe:', error);
    return null;
  }
  

}



allAreas.forEach((area) => {
    area.addEventListener("click", function (e) {
      console.log(e);
      
        const selectedArea = e.srcElement.innerText;
        console.log(selectedArea);
        
        filterByArea(selectedArea);
    });
});

async function filterByArea(area){
    try{
        
const response = await fetch(`https://nutriplan-api.vercel.app/api/meals/filter?area=${area}`);
    const data = await response.json();
    console.log(data);
    await displayMeals(data);
    recipesCount.innerText= `Showing ${data.results.length} recipes`;
}
catch (error) {
    // console.error("Error fetching areas:" , error);
  }

}


async function resetFilter(){
    try{
        
const response = await fetch(`https://nutriplan-api.vercel.app/api/meals/random?count=25`);
    const data = await response.json();
    console.log(data);
    await displayMeals(data);
    recipesCount.innerText= `Showing ${data.results.length} recipes`;

}

catch (error) {
    // console.error("Error fetching areas:" , error);
  }
}

// .addEventListener("click",function(e){
//     if(e.target.closest(".category-card")){
//         const selectedCategory=e.target.closest(".category-card").getAttribute("data-category");
//         filterByCategory(selectedCategory);
//     }
// })


viewAllCategories.addEventListener("click",function(){
    resetFilter();
})


viewAllAreas.addEventListener("click",function(){
    resetFilter();
    viewAllAreas.classList.add("bg-emerald-600", "text-white");
    allAreas.forEach(area => {
      for (const Aarea of area.children ) {
        Aarea.classList.add("bg-gray-100", "text-gray-700");
        Aarea.classList.remove("bg-emerald-600", "text-white");   
      }
    })
})






recipesGrid.addEventListener("click",function(e){
    mealDetailsSection.classList.remove("hidden");
    mealSection.classList.add("hidden");
    const selectedMealId=e.target.closest(".recipe-card").getAttribute("data-meal-id");
    console.log(selectedMealId);
    getMealDetails(selectedMealId);
})
backButton.addEventListener("click",function(){
    mealDetailsSection.classList.add("hidden");
    mealSection.classList.remove("hidden");
});
window.addEventListener("keydown",function(e){
  console.log(e.key);
  
    if(e.key=="Escape"){
        mealDetailsSection.classList.add("hidden");
        mealModal.classList.add("hidden");
    }
})
export async function getMealDetails(mealId){
    try{  
    const response = await fetch(`https://nutriplan-api.vercel.app/api/meals/${mealId}`);
    const data = await response.json();
    console.log(data);
    await displayMealDetails(data.result);
    }
    catch (error) {
        // console.error("Error fetching meal details:" , error);
//         Swal.fire({
//         icon: "error",
//         title: "Oops...",
//         text: "Something went wrong!",
//         footer: '<a href="#">Why do I have this issue?</a>'
// });
      }
  


}
async function displayMealDetails(details,nutritionData = null){
    // console.log(details.youtube);
    if(!nutritionData && details){
        nutritionData = await analyzeRecipeNutrition(details);
    }
    if (details) {
    
    
    console.log(nutritionData);
    
    mainContentDetails.innerHTML=`
                  <!-- Hero Section -->
          <div class="bg-white rounded-2xl shadow-lg overflow-hidden mb-8">
            <div class="relative h-80 md:h-96">
              <img
                src="${details.thumbnail}"
                alt="Teriyaki Chicken Casserole"
                class="w-full h-full object-cover"
              />
              <div
                class="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"
              ></div>
              <div class="absolute bottom-0 left-0 right-0 p-8">
                <div class="flex items-center gap-3 mb-3">
                  <span
                    class="px-3 py-1 bg-emerald-500 text-white text-sm font-semibold rounded-full"
                    >${details.category}</span
                  >
                  <span
                    class="px-3 py-1 bg-blue-500 text-white text-sm font-semibold rounded-full"
                    >${details.area}</span
                  >
                  <span
                    class="px-3 py-1 bg-purple-500 text-white text-sm font-semibold rounded-full"
                    >Casserole</span
                  >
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
                    <span id="hero-servings">${nutritionData.data.servings} servings</span>
                  </span>
                  <span class="flex items-center gap-2">
                    <i class="fa-solid fa-fire"></i>
                    <span id="hero-calories">${nutritionData.data.perServing.calories} cal/serving</span>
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
                <h2
                  class="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2"
                >
                  <i class="fa-solid fa-list-check text-emerald-600"></i>
                  Ingredients
                  <span class="text-sm font-normal text-gray-500 ml-auto"
                    >${details.ingredients.length} items</span
                  >
                </h2>
                <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
                  ${details.ingredients.map((ingredient) => {
                    return `
                  <div
                    class="flex items-center gap-3 p-3 bg-gray-50 rounded-xl hover:bg-emerald-50 transition-colors"
                  >
                    <input
                      type="checkbox"
                      class="ingredient-checkbox w-5 h-5 text-emerald-600 rounded border-gray-300"
                    />
                    <span class="text-gray-700">
                      <span class="font-medium text-gray-900">${ingredient.measure}</span> soy
                      ${ingredient.ingredient}
                    </span>
                  </div>
                  `;
                  }).join("")}
                </div>
              </div>

              <!-- Instructions -->
              <div class="bg-white rounded-2xl shadow-lg p-6">
                <h2
                  class="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2"
                >
                  <i class="fa-solid fa-shoe-prints text-emerald-600"></i>
                  Instructions
                </h2>
                <div class="space-y-4">
                  ${details.instructions.map((instruction) => {
                    return`
                    <div
                    class="flex gap-4 p-4 rounded-xl hover:bg-gray-50 transition-colors"
                  >
                    <div
                      class="w-10 h-10 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold shrink-0"
                    >
                      ${details.instructions.indexOf(instruction) + 1}
                    </div>
                    <p class="text-gray-700 leading-relaxed pt-2">
                      ${instruction}
                    </p>
                  </div>
                    `
                  }).join("")}
                </div>
              </div>

              <!-- Video Section -->
              <div class="bg-white rounded-2xl shadow-lg p-6">
                <h2
                  class="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2"
                >
                  <i class="fa-solid fa-video text-red-500"></i>
                  Video Tutorial
                </h2>
                <div
                  class="relative aspect-video rounded-xl overflow-hidden bg-gray-100"
                >
                  <iframe
                    src="${`https://www.youtube.com/embed/${details.youtube.slice(32,)}`}"
                    class="absolute inset-0 w-full h-full"
                    frameborder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowfullscreen
                  >
                  
                  </iframe>
                </div>
              </div>
            </div>

            <!-- Right Column - Nutrition -->
            <div class="space-y-6">
              <!-- Nutrition Facts -->
              <div class="bg-white rounded-2xl shadow-lg p-6 sticky top-24">
                <h2
                  class="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2"
                >
                  <i class="fa-solid fa-chart-pie text-emerald-600"></i>
                  Nutrition Facts
                </h2>
                <div id="nutrition-facts-container">
                  <p class="text-sm text-gray-500 mb-4">Per serving</p>

                  <div
                    class="text-center py-4 mb-4 bg-linear-to-br from-emerald-50 to-teal-50 rounded-xl"
                  >
                    <p class="text-sm text-gray-600">Calories per serving</p>
                    <p class="text-4xl font-bold text-emerald-600">${nutritionData.data.perServing.calories}</p>
                    <p class="text-xs text-gray-500 mt-1">Total:${nutritionData.data.totals.calories}  cal</p>
                  </div>

                  <div class="space-y-4">
                    <div class="flex items-center justify-between">
                      <div class="flex items-center gap-2">
                        <div class="w-3 h-3 rounded-full bg-emerald-500"></div>
                        <span class="text-gray-700">Protein</span>
                      </div>
                      <span class="font-bold text-gray-900">${nutritionData.data.perServing.protein}g</span>
                    </div>
                    <div class="w-full bg-gray-100 rounded-full h-2">
                      <div
                        class="bg-emerald-500 h-2 rounded-full"
                        style="width:${nutritionData.data.perServing.protein*2}%"
                      ></div>
                    </div>

                    <div class="flex items-center justify-between">
                      <div class="flex items-center gap-2">
                        <div class="w-3 h-3 rounded-full bg-blue-500"></div>
                        <span class="text-gray-700">Carbs</span>
                      </div>
                      <span class="font-bold text-gray-900">${nutritionData.data.perServing.carbs}g</span>
                    </div>
                    <div class="w-full bg-gray-100 rounded-full h-2">
                      <div
                        class="bg-blue-500 h-2 rounded-full"
                        style="width: ${nutritionData.data.perServing.carbs*2}%"
                      ></div>
                    </div>

                    <div class="flex items-center justify-between">
                      <div class="flex items-center gap-2">
                        <div class="w-3 h-3 rounded-full bg-purple-500"></div>
                        <span class="text-gray-700">Fat</span>
                      </div>
                      <span class="font-bold text-gray-900">${nutritionData.data.perServing.fat} g</span>
                    </div>
                    <div class="w-full bg-gray-100 rounded-full h-2">
                      <div
                        class="bg-purple-500 h-2 rounded-full"
                        style="width: ${nutritionData.data.perServing.fat*2}%"
                      ></div>
                    </div>

                    <div class="flex items-center justify-between">
                      <div class="flex items-center gap-2">
                        <div class="w-3 h-3 rounded-full bg-orange-500"></div>
                        <span class="text-gray-700">Fiber</span>
                      </div>
                      <span class="font-bold text-gray-900">${nutritionData.data.perServing.fiber}g</span>
                    </div>
                    <div class="w-full bg-gray-100 rounded-full h-2">
                      <div
                        class="bg-orange-500 h-2 rounded-full"
                        style="width: ${nutritionData.data.perServing.fiber*2}%"
                      ></div>
                    </div>

                    <div class="flex items-center justify-between">
                      <div class="flex items-center gap-2">
                        <div class="w-3 h-3 rounded-full bg-pink-500"></div>
                        <span class="text-gray-700">Sugar</span>
                      </div>
                      <span class="font-bold text-gray-900">${nutritionData.data.perServing.sugar}g</span>
                    </div>
                    <div class="w-full bg-gray-100 rounded-full h-2">
                      <div
                        class="bg-pink-500 h-2 rounded-full"
                        style="width: ${nutritionData.data.perServing.sugar*2}%"
                      ></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
    `;

    const mealModal = document.getElementById("log-meal-modal");
    const modalBtn = document.querySelector("#log-meal-btn")
    const cancelMeal = document.querySelector("#cancel-log-meal");
    const confirmMeal = document.querySelector("#confirm-log-meal");
    cancelMeal.addEventListener("click",function(){
        mealModal.classList.add("hidden");
    })
    
    modalBtn.addEventListener("click",function(){
        mealModal.classList.remove("hidden");
        const mealName = document.getElementById("meal-name");
        const modalCalories = document.getElementById("modal-calories");
        const modalImage = document.getElementById("modal-image");
        const modalprotien = document.getElementById("modal-protein");
        const modalcarbs = document.getElementById("modal-carbs");
        const modalfat = document.getElementById("modal-fat");
        
        mealName.textContent = details.name;
        modalCalories.textContent = nutritionData.data.perServing.calories;
        modalImage.src = details.thumbnail;
        modalprotien.textContent = nutritionData.data.perServing.protein;
        modalcarbs.textContent = nutritionData.data.perServing.carbs;
        modalfat.textContent = nutritionData.data.perServing.fat;

    })

    confirmMeal.addEventListener("click", function() {
    
    const mealToLog = {
        id: details.id,
        name: details.name,
        thumbnail: details.thumbnail,
        category: details.category,
        area: details.area,
        nutrition: nutritionData.data.perServing,
        totals: nutritionData.data.totals
      };
    
    allLoggedItems.push(mealToLog);

    localStorage.setItem("Logged Items", JSON.stringify(allLoggedItems));

    displayLogs();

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
else{
    Swal.fire({
  icon: "error",
  title: "fetch error",
  text: "Please try another recipe or reload the page",
  footer: '<a href="#">Request failed with status code 429</a>'
});
  }






}

const increaseServings = document.getElementById("increase-servings");
const decreaseServings = document.getElementById("decrease-servings");
const servings = document.getElementById("meal-servings");
increaseServings.addEventListener("click", function() {
  servings.value = parseFloat(servings.value) + 0.5;
});
decreaseServings.addEventListener("click", function() {
  if (servings.value <= 0.5) {
    return;
  }
  servings.value = parseFloat(servings.value) - 0.5;
});










