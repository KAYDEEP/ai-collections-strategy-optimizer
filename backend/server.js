require('dotenv').config();

const express = require("express");
const cors = require("cors");
const recommendRoute = require("./routes/recommend");
const explainRoute = require("./routes/explain");
const generateMessageRoute = require("./routes/generate-message");

const app = express();
const PORT = process.env.PORT || 5001;

// Middleware
app.use(cors());
app.use(express.json());

// Request logging
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
  next();
});

// Routes
app.use("/api/recommend", recommendRoute);
app.use("/api/explain", explainRoute);
app.use("/api/generate-message", generateMessageRoute);

// Health check
app.get("/health", (req, res) => {
  res.json({
    status: "ok",
    timestamp: new Date().toISOString(),
    service: "Collections Strategy Optimizer API",
  });
});

// Root route
app.get("/", (req, res) => {
  res.json({
    message: "Collections Strategy Optimizer API",
    version: "1.0.0",
    endpoints: [
      "GET /health - Health check",
      "GET /api/recommend/all - Get all borrowers with segmentation",
      "POST /api/recommend - Get recommendation for specific borrower",
      "POST /api/explain - Get segmentation explanation",
      "POST /api/generate-message - Generate AI message for borrower",
    ],
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: "Endpoint not found" });
});

// Error handler
app.use((err, req, res, next) => {
  console.error("Server error:", err);
  res.status(500).json({ error: "Internal server error" });
});

// Start server
app.listen(PORT, () => {
  console.log(`\n🚀 Collections Strategy Optimizer Backend`);
  console.log(`📡 Server running on http://localhost:${PORT}`);
  console.log(`🏥 Health check: http://localhost:${PORT}/health`);
  console.log(`📊 API Docs: http://localhost:${PORT}/\n`);
});
