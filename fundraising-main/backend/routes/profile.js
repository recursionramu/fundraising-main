const express = require('express');
const multer = require('multer');
const path = require('path');
const router = express.Router();
const UserProfile = require('../models/User'); // Adjust path to your user profile model

// Multer setup for avatar upload
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads/'); // Folder to store uploaded files
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + file.originalname;
    cb(null, uniqueSuffix);
  }
});
const upload = multer({ storage: storage });

// Profile update route
router.post('/profile', upload.single('avatar'), async (req, res) => {
  try {
    const {
      firstName,
      lastName,
      email,
      phone,
      country,
      address,
      occupation,
      education,
      bio,
    } = req.body;

    // Parse family JSON if sent
    let family = [];
    if (req.body.family) {
      family = JSON.parse(req.body.family);
    }

    // Construct avatar URL if file uploaded
    let avatarUrl = null;
    if (req.file) {
      avatarUrl = '/uploads/' + req.file.filename; // This path should be accessible from the frontend
    }

    // Find and update user profile in DB (adjust search/filter criteria as per your auth)
    // For example, using email to find user profile:
    const updatedProfile = await UserProfile.findOneAndUpdate(
      { email },
      {
        firstName,
        lastName,
        phone,
        country,
        address,
        occupation,
        education,
        bio,
        family,
        ...(avatarUrl && { avatarUrl }),
      },
      { new: true, upsert: true } // Create if not exists, return updated doc
    );

    res.json({ success: true, profile: updatedProfile });
  } catch (error) {
    console.error("Profile update error:", error);
    res.status(500).json({ error: error.message || "Internal server error" });
  }
});

module.exports = router;
