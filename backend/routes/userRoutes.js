// Import the Express framework
// Express is used to create server, routes, and APIs
const express = require("express");

// Import the User model
// This model is used to interact with the 'users' collection in MongoDB
const User = require("../models/User");

// Create a router object
// Router helps us group related routes (CRUD operations) in one file
const router = express.Router();


// ==================== CREATE OPERATION ====================
// This route is used to CREATE a new user
// HTTP method: POST
// URL example: /users
router.post("/", async (req, res) => {
  try {
    // Create a new User object using data sent from the client (req.body)
    const user = new User(req.body);

    // Save the new user data into MongoDB
    await user.save();

    // Send a success response with status code 201 (Created)
    // and return the created user as JSON
    res.status(201).json(user);
  } catch (err) {
    // If an error occurs (validation error, etc.),
    // send status code 400 (Bad Request) with the error details
    res.status(400).json(err);
  }
});


// ==================== READ OPERATION ====================
// This route is used to READ (fetch) all users
// HTTP method: GET
// URL example: /users
router.get("/", async (req, res) => {

  // Fetch all user documents from the MongoDB 'users' collection
  const users = await User.find();

  // Send the fetched users as a JSON response
  res.json(users);
});


// ==================== UPDATE OPERATION ====================
// This route is used to UPDATE a specific user
// HTTP method: PUT
// URL example: /users/:id
router.put("/:id", async (req, res) => {

  // Find a user by ID and update it with new data from req.body
  const updatedUser = await User.findByIdAndUpdate(
    req.params.id,   // Gets the user ID from the URL parameter
    req.body,        // New data to update
    { new: true }    // Returns the updated document instead of the old one
  );

  // Send the updated user data as JSON
  res.json(updatedUser);
});


// ==================== DELETE OPERATION ====================
// This route is used to DELETE a specific user
// HTTP method: DELETE
// URL example: /users/:id
router.delete("/:id", async (req, res) => {

  // Find a user by ID and delete it from the database
  await User.findByIdAndDelete(req.params.id);

  // Send a confirmation message after successful deletion
  res.json({ message: "User deleted" });
});


// Export the router
// This allows the routes to be used in other files (like server.js or app.js)
module.exports = router;
