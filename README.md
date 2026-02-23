Smart Campus Navigation - Starter Project
========================================

This ZIP contains a full-stack starter project (backend + frontend) for a Smart Campus Navigation System.

Quick start (assumes Node.js and MongoDB are installed):

1. Backend
   - cd backend
   - cp .env.example .env   (edit .env to set MONGO_URI)
   - npm install
   - npm run dev
   - Open in browser: http://localhost:5000/api/locations
   - To seed sample locations and generate QR images: GET http://localhost:5000/api/locations/seed/init

2. Frontend
   - cd frontend
   - cp .env.example .env   (optional) add VITE_GOOGLE_MAPS_KEY and REACT_APP_BACKEND_HOST
   - npm install
   - npm run dev
   - Open browser: http://localhost:5173

Notes:
- The frontend will show a placeholder if you haven't set a Google Maps API key. Add it to frontend/.env as VITE_GOOGLE_MAPS_KEY=YOUR_KEY
- QR images are saved to backend/public/qr when you call the seed endpoint.
