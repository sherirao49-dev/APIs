// server.js
const express = require("express");
const cors = require("cors");

const app = express();

// Middlewares
app.use(cors()); // allows React to call this API
app.use(express.json()); // helps to read JSON data

// Simple API (GET)
app.get("/api/message", (req, res) => {
  res.json({ message: "Hello from Node.js API!" });
});

// Optional API (POST)
app.post("/api/data", (req, res) => {
  res.json({ receivedData: req.body });
});

// Start server
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});
