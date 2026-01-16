require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const Blog = require('./models/Blog');

const app = express();
const PORT = process.env.PORT;

// Middleware
app.use(cors()); // Allow frontend access
app.use(express.json()); // Parse JSON bodies
app.use(express.static('public')); // Serve the frontend file

// Database Connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB Connected'))
  .catch(err => console.error('MongoDB Connection Error:', err));

// --- API ENDPOINTS ---

// 1. POST /blogs: Create a new blog post
app.post('/blogs', async (req, res) => {
  try {
    const { title, body, author } = req.body;
    // Validation is handled by Mongoose model, but we can check here too
    if (!title || !body) {
      return res.status(400).json({ error: 'Title and Body are required' });
    }
    const newBlog = await Blog.create({ title, body, author });
    res.status(201).json(newBlog);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 2. GET /blogs: Retrieve all blog posts
app.get('/blogs', async (req, res) => {
  try {
    const blogs = await Blog.find().sort({ createdAt: -1 }); // Newest first
    res.status(200).json(blogs);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch blogs' });
  }
});

// 3. GET /blogs/:id: Retrieve a single blog post
app.get('/blogs/:id', async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);
    if (!blog) return res.status(404).json({ error: 'Blog not found' });
    res.status(200).json(blog);
  } catch (error) {
    res.status(500).json({ error: 'Invalid ID format or Server Error' });
  }
});

// 4. PUT /blogs/:id: Update a blog post
app.put('/blogs/:id', async (req, res) => {
  try {
    const { title, body, author } = req.body;
    const updatedBlog = await Blog.findByIdAndUpdate(
      req.params.id,
      { title, body, author },
      { new: true, runValidators: true } // Return the updated doc & validate
    );
    if (!updatedBlog) return res.status(404).json({ error: 'Blog not found' });
    res.status(200).json(updatedBlog);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 5. DELETE /blogs/:id: Delete a blog post
app.delete('/blogs/:id', async (req, res) => {
  try {
    const deletedBlog = await Blog.findByIdAndDelete(req.params.id);
    if (!deletedBlog) return res.status(404).json({ error: 'Blog not found' });
    res.status(200).json({ message: 'Blog deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Server Error' });
  }
});

// Start Server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});