$jsonText = Get-Content "data/recipes.json" -Raw -Encoding UTF8
$recipes = $jsonText | ConvertFrom-Json
foreach ($recipe in $recipes) {
    $filename = "data/posts/" + $recipe.id + ".json"
    $recipeJson = $recipe | ConvertTo-Json -Depth 10
    # In PS 5.1, ConvertTo-Json escapes non-ASCII characters. 
    # We want literal characters. Let's use a trick or just accept it if we have to.
    # Actually, let's try to use a more robust way to save.
    [System.IO.File]::WriteAllText($filename, $recipeJson, [System.Text.Encoding]::UTF8)
}
