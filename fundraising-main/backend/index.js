require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const multer = require('multer');
const path = require('path');

// MongoDB URI (from .env or fallback)
const MONGO_URI = process.env.MONGO_URI || 
  'mongodb+srv://samarth:eVHRoJmkvtecfQGx@cluster0.yzdtvop.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0';

// Connect to MongoDB
mongoose.connect(MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.error("MongoDB connection error:", err.message));

// Models
const Fundraiser = require('./models/Fundraiser');

const app = express();

// Middleware setup
app.use(cors());
app.use(express.json());

// Serve uploads folder as static files so frontend can access uploaded images
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Multer storage setup for file uploads
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads/');
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + file.originalname;
    cb(null, uniqueSuffix);
  },
});
const upload = multer({ storage });

// Test route
app.get('/', (req, res) => {
  res.send('Backend server running');
});

// Fundraiser creation endpoint with image upload handling
app.post('/api/fundraisers', upload.single('image'), async (req, res) => {
  try {
    const { title, category, goal, endDate, description, story } = req.body;
    let imageUrl = null;

    if (req.file) {
      imageUrl = '/uploads/' + req.file.filename;
    }

    const fundraiser = new Fundraiser({
      title,
      category,
      goal,
      endDate,
      description,
      story,
      imageUrl,
    });

    await fundraiser.save();
    res.status(201).json({ success: true, fundraiser });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

// Add this GET route below the POST route
app.get('/api/fundraisers', async (req, res) => {
  try {
    const fundraisers = await Fundraiser.find().sort({ createdAt: -1 });
    res.json(fundraisers);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch fundraisers' });
  }
});

// New route to get a single fundraiser by ID
app.get('/api/fundraisers/:id', async (req, res) => {
  try {
    const fundraiser = await Fundraiser.findById(req.params.id);
    if (!fundraiser) return res.status(404).json({ error: "Not found" });
    res.json(fundraiser);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch fundraiser' });
  }
});

// Routes for Auth and Profile
const authRoutes = require('./routes/auth');
const profileRoutes = require('./routes/profile');
app.use('/api/auth', authRoutes);
app.use('/api/profile', profileRoutes);

// Global error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(err.status || 500).json({
    error: err.message || 'Internal Server Error',
  });
});

// Catch-all 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Not found' });
});

// Start the server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
