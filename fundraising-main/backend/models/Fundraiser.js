// backend/models/Fundraiser.js

const mongoose = require('mongoose');

const FundraiserSchema = new mongoose.Schema({
  title:      { type: String, required: true },
  category:   { type: String, required: true },
  goal:       { type: Number, required: true },
  endDate:    { type: Date,   required: true },
  description:{ type: String, required: true, maxlength: 200 },
  story:      { type: String, required: true },
  imageUrl:   { type: String } // This will hold the image path (optional)
}, {
  timestamps: true // Adds createdAt and updatedAt timestamps automatically
});

module.exports = mongoose.model('Fundraiser', FundraiserSchema);
