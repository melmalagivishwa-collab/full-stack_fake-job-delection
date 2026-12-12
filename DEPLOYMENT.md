# Deployment

This project deploys the React client to GitHub Pages and the Express API to Render.

## 1. Deploy the API

1. In Render, choose **New > Blueprint** and select this repository.
2. Set `MONGO_URI` to a MongoDB Atlas connection string.
3. Set `CLIENT_ORIGIN` to the client origin, for example
   `https://melmalagivishwa-collab.github.io`.
4. Deploy the blueprint. Its API URL will look like
   `https://fake-job-detection-api.onrender.com`.

If the API's generated Render name differs from the blueprint name, use the actual
Render service URL in the next step.

## 2. Configure the client

In the GitHub repository, open **Settings > Secrets and variables > Actions >
Variables**, then add:

- `VITE_API_URL`: the Render API URL without a trailing slash

Enable GitHub Pages at **Settings > Pages > Build and deployment > Source >
GitHub Actions**.

## 3. Deploy

Push to `main` or `master`, or run **Build and deploy** manually from the Actions
tab. The workflow builds and deploys the client. Render redeploys the API when the
API source changes.

Verify deployment:

- Client: `https://<owner>.github.io/<repository>/`
- API health: `https://<render-service>.onrender.com/api/health`
