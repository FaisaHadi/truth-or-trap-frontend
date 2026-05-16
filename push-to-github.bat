@echo off
echo ========================================
echo GitHub Push Script
echo ========================================
echo.
echo INSTRUCTIONS:
echo 1. Create Personal Access Token at: https://github.com/settings/tokens
echo 2. Replace YOUR_TOKEN_HERE below with your actual token
echo 3. Run this script
echo.
pause

REM Replace YOUR_TOKEN_HERE with your actual GitHub token
git push https://YOUR_TOKEN_HERE@github.com/FaisaHadi/truth-or-trap-frontend.git main

echo.
echo ========================================
echo Push Complete!
echo ========================================
pause
