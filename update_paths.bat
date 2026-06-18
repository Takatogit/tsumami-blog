@echo off
for %%f in (data\posts\recipe*.json) do (
    powershell -NoProfile -Command "(Get-Content '%%f') -replace 'assets/recipe', 'assets/images/recipes/recipe' | Set-Content '%%f'"
)
