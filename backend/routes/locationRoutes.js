const express = require("express");
const router = express.Router();
const Location = require("../models/Location");

// ✅ GET /api/locations
// Returns all saved locations
router.get("/", async (req, res) => {
  try {
    const locations = await Location.find();
    res.json(locations);
  } catch (err) {
    console.error("Error fetching locations:", err);
    res.status(500).json({ error: "Server error" });
  }
});

// ✅ POST /api/scan
// Used when QR code is scanned
router.post("/scan", (req, res) => {
  const { qrData } = req.body;
  console.log("QR Data received:", qrData);
  res.json({ message: `QR data received: ${qrData}` });
});

module.exports = router;
