import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import mongoose from "mongoose";
import detect from "detect-port"; // 👈 new import
import buildingRoutes from "./routes/buildings.js"; // ✅ Correct import path

dotenv.config();
const app = express();

// ✅ Middleware
app.use(cors());
app.use(express.json());

// ✅ Test route
app.get("/api/test", (req, res) => {
  res.json({ message: "Backend connected successfully 🚀" });
});

// ✅ Buildings route
app.use("/api/buildings", buildingRoutes);

// ✅ MongoDB Connection (optional)
const MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27017/smartcampus";
mongoose
  .connect(MONGO_URI)
  .then(() => console.log("✅ MongoDB connected successfully"))
  .catch((err) => console.log("❌ MongoDB connection error:", err));

// ✅ Auto-detect available port
const DEFAULT_PORT = process.env.PORT || 6000;

const startServer = async () => {
  try {
    const availablePort = await detect(DEFAULT_PORT);
    if (availablePort !== DEFAULT_PORT) {
      console.log(`⚠️ Port ${DEFAULT_PORT} is busy. Switching to port ${availablePort}...`);
    }

    app.listen(availablePort, () => {
      console.log(`✅ Server running on http://localhost:${availablePort}`);
    });
  } catch (err) {
    console.error("❌ Failed to start server:", err);
    process.exit(1);
  }
};

startServer();
