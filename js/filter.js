/**
 * Recipe Filter Module
 * Handles filtering logic based on recipe tags.
 */
const RecipeFilter = {
  DRINK_TAGS: ['ビール', 'ワイン', 'ハイボール', '日本酒', '焼酎'],

  /**
   * Extracts feature/mood tags (everything except drinks) from the recipes list.
   * @param {Array} recipes - List of recipes.
   * @returns {Array<string>} Array of unique feature tags.
   */
  extractFeatures(recipes) {
    const tags = new Set();
    recipes.forEach(recipe => {
      if (recipe.tags) {
        recipe.tags.forEach(tag => {
          if (!this.DRINK_TAGS.includes(tag)) {
            tags.add(tag);
          }
        });
      }
    });
    return Array.from(tags);
  },

  /**
   * Extracts drink pairing tags from the recipes list.
   * @param {Array} recipes - List of recipes.
   * @returns {Array<string>} Array of unique drink tags.
   */
  extractDrinks(recipes) {
    const tags = new Set();
    recipes.forEach(recipe => {
      if (recipe.tags) {
        recipe.tags.forEach(tag => {
          if (this.DRINK_TAGS.includes(tag)) {
            tags.add(tag);
          }
        });
      }
    });
    return Array.from(tags);
  },

  /**
   * Filters recipes by both selected feature and selected drink (AND match).
   * @param {Array} recipes - The full list of recipes.
   * @param {string} selectedFeature - The feature tag to filter by.
   * @param {string} selectedDrink - The drink tag to filter by.
   * @returns {Array} The filtered list of recipes.
   */
  filterRecipes(recipes, selectedFeature, selectedDrink) {
    return recipes.filter(recipe => {
      const matchFeature = !selectedFeature || selectedFeature === 'すべて' || (recipe.tags && recipe.tags.includes(selectedFeature));
      const matchDrink = !selectedDrink || selectedDrink === 'すべて' || (recipe.tags && recipe.tags.includes(selectedDrink));
      return matchFeature && matchDrink;
    });
  }
};
