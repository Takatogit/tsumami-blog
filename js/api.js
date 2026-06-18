/**
 * Recipe API Utility
 * Provides methods to fetch recipe data from the server.
 */
const RecipeAPI = {
  /**
   * Fetches the list of all recipes.
   * @returns {Promise<Array>} List of recipe summaries.
   */
  async getRecipes() {
    try {
      const response = await fetch('data/recipes.json');
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error fetching recipes:', error);
      throw error;
    }
  },

  /**
   * Fetches detail for a specific recipe.
   * @param {string} id - The ID of the recipe.
   * @returns {Promise<Object>} The recipe detail.
   */
  async getRecipeById(id) {
    try {
      const response = await fetch(`data/posts/${id}.json`);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const data = await response.json();
      return data;
    } catch (error) {
      console.error(`Error fetching recipe with ID ${id}:`, error);
      throw error;
    }
  }
};
