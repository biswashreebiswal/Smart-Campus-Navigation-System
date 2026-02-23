Backend README
--------------
1. Copy .env.example to .env and set MONGO_URI
   e.g. MONGO_URI=mongodb://localhost:27017/smartcampus
2. Install dependencies:
   cd backend
   npm install
3. Run the server:
   npm run dev   # requires nodemon (dev) or npm start
4. Seed sample data (optional):
   GET http://localhost:5000/api/seed  (this will create sample locations and QR images)
