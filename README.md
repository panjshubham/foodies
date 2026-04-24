# NutriSense - Smart Food & Health Companion

NutriSense is a lightweight, AI-powered health assistant that helps users make healthier food choices. Built for the AMD Day 1 Hackathon, it features a zero-trust architecture where API keys are strictly handled on the client side.

## Features
- **Smart Recommendations**: Empathic dietary consulting and harm-reduction strategies.
- **Zero-Trust Security**: Google Gemini API keys are processed locally; never sent to the server.
- **Accessible UI**: Fully compliant with ARIA standards and high-contrast visuals.
- **Lightweight**: Containerized using Alpine Linux and minimal dependencies.

## Local Development
1. Install Node.js.
2. Run `npm install` to install dependencies.
3. Run `npm start` to start the server on port 8080.
4. Visit `http://localhost:8080`.

## Deployment to Google Cloud Run
You can easily deploy this containerized app to Google Cloud Run using the `gcloud` CLI.

1. Authenticate with Google Cloud:
   ```bash
   gcloud auth login
   gcloud config set project [YOUR_PROJECT_ID]
   ```
2. Deploy directly from source:
   ```bash
   gcloud run deploy nutrisense \
     --source . \
     --region us-central1 \
     --allow-unauthenticated \
     --port 8080
   ```
3. Once deployed, Cloud Run will provide you with a secure HTTPS URL for your application.
