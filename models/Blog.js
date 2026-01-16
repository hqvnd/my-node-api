const mongoose = require('mongoose');

const blogSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Title is required'] // Validation
  },
  body: {
    type: String,
    required: [true, 'Body content is required'] // Validation
  },
  author: {
    type: String,
    default: "Anonymous" // Default value
  }
}, { timestamps: true }); // Automatically adds createdAt and updatedAt

module.exports = mongoose.model('Blog', blogSchema, 'Blogs');