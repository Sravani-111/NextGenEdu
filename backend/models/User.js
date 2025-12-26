// Import the mongoose library
// Mongoose is used to connect Node.js with MongoDB and define schemas/models
const mongoose = require("mongoose");

// Create a new schema using mongoose.Schema
// A schema defines the structure (fields and rules) of documents in a MongoDB collection
const userSchema = new mongoose.Schema({

  // 'name' field for the user
  name: {
    // Specifies that the value of 'name' must be a string
    type: String,

    // Makes this field mandatory
    // MongoDB will not allow saving a document without 'name'
    required: true
  },

  // 'email' field for the user
  email: {
    // Specifies that the value of 'email' must be a string
    type: String,

    // Makes this field mandatory
    // MongoDB will not allow saving a document without 'email'
    required: true
  }
});

// Export the model so it can be used in other files
// "User" is the model name
// MongoDB will automatically create a collection named 'users'
// userSchema tells MongoDB how each user document should look
module.exports = mongoose.model("User", userSchema);
