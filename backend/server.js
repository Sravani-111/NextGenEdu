// Import the Express framework
// Express is used to create the server and handle routes/APIs
const express = require("express");

// Import Mongoose
// Mongoose is used to connect Node.js with MongoDB
const mongoose = require("mongoose");

// Import CORS middleware
// CORS allows requests from different origins (e.g., React frontend)
const cors = require("cors");

// Create an Express application instance
const app = express();

// Enable CORS for all incoming requests
// This allows frontend applications to access this backend
app.use(cors());

// Enable JSON body parsing
// This allows the server to read JSON data sent in request bodies
app.use(express.json());


// ==================== MONGODB CONNECTION ====================
// Connect to MongoDB using Mongoose
mongoose
  .connect("mongodb://127.0.0.1:27017/crudDB")
  // If the connection is successful, log a success message
  .then(() => console.log("MongoDB Connected"))
  // If there is an error, log the error message
  .catch(err => console.log(err));


// ==================== ROUTES ====================
// Import user-related routes
// These routes handle CRUD operations for users
const userRoutes = require("./routes/userRoutes");

// Register the routes with a base URL
// All routes inside userRoutes will start with /api/users
// Example: POST /api/users, GET /api/users
app.use("/api/users", userRoutes);


// ==================== SERVER START ====================
// Start the server on port 5000
app.listen(5000, () => {
  // Log a message when the server starts successfully
  console.log("Server running on port 5000");
});
