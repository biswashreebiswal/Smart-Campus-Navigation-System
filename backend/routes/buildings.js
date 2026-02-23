import express from "express";
const router = express.Router();

// 📍 Centurion University Bhubaneswar (CUTM) - Sample building coordinates
// (You can adjust these lat/lng using Google Maps if needed)
const buildings = [
  { id: 1, name: "Main Gate", lat: 20.267826, lng: 85.843277 },
  { id: 2, name: "Admin Block", lat: 20.267925, lng: 85.842895 },
  { id: 3, name: "Academic Block A", lat: 20.268295, lng: 85.842512 },
  { id: 4, name: "Academic Block B", lat: 20.268616, lng: 85.842162 },
  { id: 5, name: "Library", lat: 20.268935, lng: 85.841815 },
  { id: 6, name: "Hostel - Boys", lat: 20.269400, lng: 85.842920 },
  { id: 7, name: "Hostel - Girls", lat: 20.269870, lng: 85.843210 },
  { id: 8, name: "Canteen", lat: 20.268750, lng: 85.842720 },
  { id: 9, name: "Auditorium", lat: 20.268050, lng: 85.841980 },
  { id: 10, name: "Mechanical Workshop", lat: 20.268950, lng: 85.843850 },
  { id: 11, name: "Civil Engineering Dept", lat: 20.269300, lng: 85.843450 },
  { id: 12, name: "ECE Department", lat: 20.268450, lng: 85.843150 },
  { id: 13, name: "Parking Area", lat: 20.267700, lng: 85.842650 },
  { id: 14, name: "Playground", lat: 20.269950, lng: 85.844000 }
];

// ✅ GET all building locations
router.get("/", (req, res) => {
  res.json(buildings);
});

export default router;
