# Full-Stack Fake Job Detection

## Server setup

1. Install dependencies:
   ```powershell
   npm install
   ```
2. Configure `server/.env`:
   ```dotenv
   PORT=5000
   MONGO_URI=mongodb+srv://<username>:<password>@<cluster-host>/<database>
   JWT_SECRET=<a-long-random-secret>
   ```
3. In MongoDB Atlas, create a database user and add the server machine's public IP to
   **Network Access**. URL-encode special characters in the MongoDB password.
4. Start the API:
   ```powershell
   npm start
   ```

The server exposes `GET /api/health`; when MongoDB is unavailable it returns HTTP 503.

## Deployment

The repository includes a Render Blueprint at [`../../render.yaml`](../../render.yaml).
In Render, create a Blueprint from this repository. Set `MONGO_URI` and
`CLIENT_ORIGIN` when prompted. `CLIENT_ORIGIN` is the deployed GitHub Pages
origin, such as `https://username.github.io`, without a trailing slash.