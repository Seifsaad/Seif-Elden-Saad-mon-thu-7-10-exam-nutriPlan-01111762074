
const productCategories = document.querySelector("#product-categories")
const productSearchInput = document.querySelector("#product-search-input")
const productsGrid = document.querySelector("#products-grid")
const productCategoriesAll = document.querySelectorAll("#product-categories")
const productByScore = document.querySelectorAll(".nutri-score-filter")
console.log(productCategoriesAll);



export async function getProductScanner() {
    try{
        const response = await fetch("https://nutriplan-api.vercel.app/api/products/categories");
        const data = await response.json();        
        return data;
    }
    catch (error) {
        console.error("Error fetching areas:" , error);
    }
}

export async function displayProductsCategories(data){
      const catData=data.results;
  if (catData) {
    // console.log(catData);
  
  
   catData.forEach((cat) => {
    productCategories.innerHTML += `
                    <button
                class="product-category-btn px-4 py-2 bg-red-100 text-red-700 rounded-lg text-sm font-medium whitespace-nowrap hover:bg-emerald-200 transition-all"
              >
                ${cat.name}
              </button>
              `;
  });
}

 }

 export async function getProductByCategory(category){
    try{
        const response = await fetch(`https://nutriplan-api.vercel.app/api/products/category/${category}`);
        const data = await response.json();
        console.log(data);        
        displayProducts(data);
        return data
    }
    catch (error) {
        console.error("Error fetching areas:" , error);
    }
}

export async function displayProducts(data){
    const products=data.results;
    productsGrid.innerHTML="";
    if (products) {
    //   console.log(products);
    
      products.forEach((product) => {
        // console.log(product);
        
        productsGrid.innerHTML += `
                           <div
                class="product-card bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer group"
                data-barcode="7613034626844"
              >
                <div
                  class="relative h-40 bg-gray-100 flex items-center justify-center overflow-hidden"
                >
                  <img
                    class="w-full h-full object-contain group-hover:scale-110 transition-transform duration-300"
                    src="${product.image}"
                    alt="${product.name}"
                    loading="lazy"
                  />

                  <!-- Nutri-Score Badge -->
                  <div
                    class="absolute top-2 left-2 bg-green-500 text-white text-xs font-bold px-2 py-1 rounded uppercase"
                  >
                    Nutri-Score ${product.nutritionGrade}
                  </div>

                  <!-- NOVA Badge -->
                  <div
                    class="absolute top-2 right-2 bg-lime-500 text-white text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center"
                    title="NOVA 2"
                  >
                    ${product.novaGroup}
                  </div>
                </div>

                <div class="p-4">
                  <p
                    class="text-xs text-emerald-600 font-semibold mb-1 truncate"
                  >
                    ${product.brand}
                  </p>
                  <h3
                    class="font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-emerald-600 transition-colors"
                  >
                    ${product.name}
                  </h3>

                  <div
                    class="flex items-center gap-3 text-xs text-gray-500 mb-3"
                  >
                    <span
                      ><i class="fa-solid fa-weight-scale mr-1"></i>250g</span
                    >
                    <span
                      ><i class="fa-solid fa-fire mr-1"></i>${product.nutrients.calories} kcal/100g</span
                    >
                  </div>

                  <!-- Mini Nutrition -->
                  <div class="grid grid-cols-4 gap-1 text-center">
                    <div class="bg-emerald-50 rounded p-1.5">
                      <p class="text-xs font-bold text-emerald-700">${product.nutrients.protein}g</p>
                      <p class="text-[10px] text-gray-500">Protein</p>
                    </div>
                    <div class="bg-blue-50 rounded p-1.5">
                      <p class="text-xs font-bold text-blue-700">${product.nutrients.carbs}g</p>
                      <p class="text-[10px] text-gray-500">Carbs</p>
                    </div>
                    <div class="bg-purple-50 rounded p-1.5">
                      <p class="text-xs font-bold text-purple-700">${product.nutrients.fat}g</p>
                      <p class="text-[10px] text-gray-500">Fat</p>
                    </div>
                    <div class="bg-orange-50 rounded p-1.5">
                      <p class="text-xs font-bold text-orange-700">${product.nutrients.sugar}g</p>
                      <p class="text-[10px] text-gray-500">Sugar</p>
                    </div>
                  </div>
                </div>
              </div> 
                        `;
      });
    }
}
productsGrid.classList.add("hidden");
productCategoriesAll.forEach((category) => {
    category.addEventListener("click", function (e) {
        const selectedCategory = e.target.textContent;        
        getProductByCategory(selectedCategory);
        productsGrid.classList.remove("hidden");
    });
});

// productsGrid.classList.add("hidden");











