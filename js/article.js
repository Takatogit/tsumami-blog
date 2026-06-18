/**
 * JavaScript logic for the recipe detail page (article.html).
 */
document.addEventListener('DOMContentLoaded', async () => {
  const container = document.getElementById('recipe-detail-container');
  if (!container) return;

  // Extract recipe ID from URL params
  const urlParams = new URLSearchParams(window.location.search);
  const recipeId = urlParams.get('id');

  if (!recipeId) {
    showError('レシピが見つかりませんでした。詳細なIDが指定されていません。');
    return;
  }

  try {
    showLoading();
    const recipe = await RecipeAPI.getRecipeById(recipeId);
    hideLoading();

    if (!recipe) {
      showError('指定されたレシピデータが見つかりませんでした。');
      return;
    }

    renderRecipeDetail(recipe);
  } catch (error) {
    showError('レシピデータの読み込みに失敗しました。');
    console.error(error);
  }

  /**
   * Render recipe details to page
   */
  function renderRecipeDetail(recipe) {
    // Page Title Update
    document.title = `${recipe.title} | たのしいお酒おつまみブログ`;

    // Dynamic pairing icon
    let pairingIcon = '🍺';
    if (recipe.pairing.tags.includes('ワイン')) pairingIcon = '🍷';
    if (recipe.pairing.tags.includes('ハイボール')) pairingIcon = '🥃';

    container.innerHTML = `
      <article class="recipe-detail-card">
        <div class="recipe-detail-image-wrapper">
          <img src="${recipe.image}" alt="${recipe.title}" class="recipe-detail-image">
        </div>
        <div class="recipe-detail-content">
          <div class="recipe-detail-tags">
            ${recipe.tags.map(tag => `<span class="badge">${tag}</span>`).join('')}
          </div>
          <h1 class="recipe-detail-title">${recipe.title}</h1>
          
          <div class="recipe-detail-body">
            <!-- Ingredients Block -->
            <div class="ingredients-section">
              <h2 class="detail-block-title">
                <span style="font-size: 1.1rem; color: var(--primary-color);">📋</span> 材料（1〜2人分）
              </h2>
              <ul class="ingredients-list">
                ${recipe.ingredients.map(ing => {
                  const parts = ing.split('：');
                  const name = parts[0] || ing;
                  const amount = parts[1] || '';
                  return `
                    <li>
                      <span class="ingredient-name">${name}</span>
                      <span class="ingredient-amount">${amount}</span>
                    </li>
                  `;
                }).join('')}
              </ul>
            </div>
            
            <!-- Steps Block -->
            <div class="steps-section">
              <h2 class="detail-block-title">
                <span style="font-size: 1.1rem; color: var(--primary-color);">🍳</span> 作り方
              </h2>
              <ol class="steps-list">
                ${recipe.steps.map((step, idx) => `
                  <li class="step-item">
                    <span class="step-number">${idx + 1}</span>
                    <span class="step-text">${step}</span>
                  </li>
                `).join('')}
              </ol>
            </div>
            
            <!-- Tip Block -->
            ${recipe.tip ? `
              <div class="tip-box">
                <h3 class="tip-title">💡 美味しく作るコツ・ポイント</h3>
                <p class="tip-text">${recipe.tip}</p>
              </div>
            ` : ''}
            
            <!-- Pairing Block -->
            <div class="pairing-box">
              <h3 class="pairing-title">${pairingIcon} このおつまみに合うお酒：${recipe.pairing.tags.join(', ')}</h3>
              <p class="pairing-text">${recipe.pairing.text}</p>
            </div>
          </div>
        </div>
      </article>

      <div class="back-btn-wrapper">
        <a href="index.html" class="back-btn" onclick="history.back(); return false;">
          ← レシピ一覧に戻る
        </a>
      </div>
    `;
  }

  function showLoading() {
    container.innerHTML = `
      <div style="text-align: center; padding: 6rem 0;">
        <div class="spinner" style="width: 50px; height: 50px; border: 4px solid var(--border-color); border-top-color: var(--primary-color); border-radius: 50%; animation: spin 1s linear infinite; margin: 0 auto 1.5rem;"></div>
        <p style="color: var(--text-muted); font-size: 1rem;">レシピ詳細を読み込んでいます...</p>
      </div>
    `;
  }

  function hideLoading() {
    container.innerHTML = '';
  }

  function showError(message) {
    container.innerHTML = `
      <div style="text-align: center; padding: 6rem 0; color: #d9534f;">
        <h2 style="font-size: 1.5rem; margin-bottom: 1rem;">エラーが発生しました</h2>
        <p style="color: var(--text-muted); margin-bottom: 2rem;">${message}</p>
        <a href="index.html" class="back-btn" onclick="history.back(); return false;">レシピ一覧に戻る</a>
      </div>
    `;
  }
});

// CSS spin animation inject
const style = document.createElement('style');
style.textContent = `
  @keyframes spin {
    to { transform: rotate(360deg); }
  }
`;
document.head.appendChild(style);
