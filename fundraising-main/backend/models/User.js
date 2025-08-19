const mongoose = require('mongoose');

const familySchema = new mongoose.Schema({
  name: String,
  relation: String,
}, { _id: true });

const userSchema = new mongoose.Schema({
  firstName: String,
  lastName: String,
  email: { type: String, unique: true },
  password: String,
  phone: String,
  country: String,
  address: String,
  occupation: String,
  education: String,
  bio: String,
  avatar: String, // file path or url
  family: [familySchema],
});

module.exports = mongoose.model('User', userSchema);
