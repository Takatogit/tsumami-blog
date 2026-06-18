/**
 * Main application logic for the recipe listing page.
 */
document.addEventListener('DOMContentLoaded', async () => {
  const recipeGrid = document.getElementById('recipe-grid');
  const featuresWrapper = document.getElementById('filter-features-wrapper');
  const drinksWrapper = document.getElementById('filter-drinks-wrapper');
  
  if (!recipeGrid || !featuresWrapper || !drinksWrapper) return;

  let allRecipes = [];
  let currentFeature = 'すべて';
  let currentDrink = 'すべて';

  // Fetch initial recipe list
  try {
    showLoading();
    allRecipes = await RecipeAPI.getRecipes();
    hideLoading();
    
    // Set up filter rows
    setupFilterButtons(allRecipes);
    
    // Render initial grid
    renderRecipes(allRecipes);
  } catch (error) {
    showError('レシピデータの読み込みに失敗しました。');
    console.error(error);
  }

  /**
   * Set up filter buttons for both rows.
   */
  function setupFilterButtons(recipes) {
    // 1. Feature filters
    const features = RecipeFilter.extractFeatures(recipes);
    const featureOptions = ['すべて', ...features];

    featuresWrapper.innerHTML = '';
    featureOptions.forEach(tag => {
      const btn = document.createElement('button');
      btn.className = `filter-btn ${tag === currentFeature ? 'active' : ''}`;
      btn.textContent = tag;
      
      btn.addEventListener('click', () => {
        featuresWrapper.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentFeature = tag;
        applyFilters();
      });

      featuresWrapper.appendChild(btn);
    });

    // 2. Drink filters
    const drinks = RecipeFilter.extractDrinks(recipes);
    const drinkOptions = ['すべて', ...drinks];

    drinksWrapper.innerHTML = '';
    drinkOptions.forEach(tag => {
      const btn = document.createElement('button');
      btn.className = `filter-btn ${tag === currentDrink ? 'active' : ''}`;
      btn.textContent = tag;
      
      btn.addEventListener('click', () => {
        drinksWrapper.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentDrink = tag;
        applyFilters();
      });

      drinksWrapper.appendChild(btn);
    });
  }

  /**
   * Apply selected filters and re-render grid.
   */
  function applyFilters() {
    const filtered = RecipeFilter.filterRecipes(allRecipes, currentFeature, currentDrink);
    renderRecipes(filtered);
  }

  /**
   * Render recipe list into the grid.
   */
  function renderRecipes(recipes) {
    recipeGrid.innerHTML = '';
    
    if (recipes.length === 0) {
      recipeGrid.innerHTML = '<div class="no-recipes">該当するレシピが見つかりませんでした。</div>';
      return;
    }

    recipes.forEach((recipe, index) => {
      const card = document.createElement('div');
      card.className = 'recipe-card hover-lift';
      card.style.animationDelay = `${index * 0.03}s`; // Stagger effect
      
      // Select appropriate icon for pairing
      let pairingIcon = '🍺';
      if (recipe.pairing.tags.includes('ワイン')) pairingIcon = '🍷';
      if (recipe.pairing.tags.includes('ハイボール')) pairingIcon = '🥃';
      if (recipe.pairing.tags.includes('日本酒')) pairingIcon = '🍶';

      card.innerHTML = `
        <div class="recipe-card-image-wrapper">
          <img src="${recipe.image}" alt="${recipe.title}" class="recipe-card-image" loading="lazy">
        </div>
        <div class="recipe-card-content">
          <div class="recipe-card-tags">
            ${recipe.tags.map(tag => `<span class="badge">${tag}</span>`).join('')}
          </div>
          <h3 class="recipe-card-title">${recipe.title}</h3>
          <div class="recipe-card-footer">
            <span class="pairing-tag-indicator">
              <span class="pairing-icon">${pairingIcon}</span> ${recipe.pairing.tags.join(', ')}
            </span>
            <span style="font-weight: 500; display: inline-flex; align-items: center; gap: 0.25rem;">
              レシピを見る <span style="transition: transform 0.2s ease;" class="arrow">→</span>
            </span>
          </div>
        </div>
      `;

      // Navigate to detail page on click
      card.addEventListener('click', () => {
        window.location.href = `article.html?id=${recipe.id}`;
      });

      // Hover micro-interaction for the arrow
      card.addEventListener('mouseenter', () => {
        const arrow = card.querySelector('.arrow');
        if (arrow) arrow.style.transform = 'translateX(4px)';
      });
      card.addEventListener('mouseleave', () => {
        const arrow = card.querySelector('.arrow');
        if (arrow) arrow.style.transform = 'translateX(0)';
      });

      recipeGrid.appendChild(card);
    });
  }

  function showLoading() {
    recipeGrid.innerHTML = `
      <div class="loading-spinner-wrapper" style="grid-column: 1 / -1; text-align: center; padding: 4rem 0;">
        <div class="spinner" style="width: 40px; height: 40px; border: 3px solid var(--border-color); border-top-color: var(--primary-color); border-radius: 50%; animation: spin 1s linear infinite; margin: 0 auto 1rem;"></div>
        <p style="color: var(--text-muted); font-size: 0.9rem;">レシピを読み込んでいます...</p>
      </div>
    `;
  }

  function hideLoading() {
    const loading = recipeGrid.querySelector('.loading-spinner-wrapper');
    if (loading) loading.remove();
  }

  function showError(message) {
    recipeGrid.innerHTML = `
      <div class="error-message-wrapper" style="grid-column: 1 / -1; text-align: center; padding: 4rem 0; color: #d9534f;">
        <p style="font-weight: 700; font-size: 1.1rem; margin-bottom: 0.5rem;">エラーが発生しました</p>
        <p style="color: var(--text-muted); font-size: 0.9rem;">${message}</p>
      </div>
    `;
  }
});

// CSS spin animation definition inject
const style = document.createElement('style');
style.textContent = `
  @keyframes spin {
    to { transform: rotate(360deg); }
  }
  .recipe-card {
    opacity: 0;
    transform: translateY(15px);
    animation: cardFadeIn 0.5s cubic-bezier(0.25, 0.8, 0.25, 1) forwards;
  }
  @keyframes cardFadeIn {
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
  .no-recipes {
    grid-column: 1 / -1;
    text-align: center;
    padding: 4rem 0;
    color: var(--text-muted);
    font-size: 1.05rem;
  }
`;
document.head.appendChild(style);
