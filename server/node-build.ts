/**
 * Production server entry point
 * Starts the Club & Hospitality Intelligence Platform API Server
 */

import app from "./index";

const PORT = parseInt(process.env["PORT"] || "3001", 10);

// Start the server
app.listen(PORT, () => {
  console.log(`🚀 Chirp Platform API Server running on port ${PORT}`);
  console.log(`📚 API Documentation available at http://localhost:${PORT}/api-docs`);
  console.log(`🏥 Health check endpoint: http://localhost:${PORT}/api/health`);
});
