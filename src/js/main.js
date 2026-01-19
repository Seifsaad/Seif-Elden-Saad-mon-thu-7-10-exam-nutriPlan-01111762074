/**
 * NutriPlan - Main Entry Point
 * 
 * This is the main entry point for the application.
 * Import your modules and initialize the app here.
 */

// Initialize Meals and Recipes Module
import { displayLogs } from './FoodLog.js';
import { displayarea, displaycategories, displayMeals, getAllCategories, getAllEreas, getMealDetails, getMeals } from './Meals&recipes.js';
import { displayProducts, displayProductsCategories,getProductByCategory,getProductScanner } from './ProductScanner.js';
async function initializeApp() {
  console.log('fetching data..');
  
  const fetchCategories = await getAllCategories();
  const fetchEreas = await getAllEreas();
  const fetchMeals = await getMeals();
  const allLoggedItems = await getMealDetails();
  const fetchProducts = await getProductScanner();
  const fetchProductByCategory = await getProductByCategory();


  displaycategories(fetchCategories);
  displayarea(fetchEreas);
  displayMeals(fetchMeals);
  displayLogs(allLoggedItems);
  displayProductsCategories(fetchProducts);
  displayProducts(fetchProductByCategory);
  
  

  // try {
  //   await getAllEreas();
  //   await getAllCategories();
  //   await getMeals();
  //   // await getMealDetails();
  // } catch (error) {
  //   console.error("Error initializing app:", error);
  // }
}
initializeApp();


