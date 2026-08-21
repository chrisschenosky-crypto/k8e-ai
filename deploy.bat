@echo off
echo === K8E DEPLOY ===
echo Deploying k8e-ai.com to Netlify production...
cd /d M:\03_K8E_Project\Website\k8e-site-v6
netlify deploy --prod --skip-functions-cache
echo === DONE ===
pause
