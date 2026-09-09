const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({

  name: {
    type: String,
    trim: true,
    default: ""
  },

  phone: {
    type: String,
    required: true,
    unique: true,
    trim: true
  },

  branch: {
    type: String,
    enum: ["CSE"],
    default: "CSE"
  },

  year: {
    type: Number,
    enum: [1, 2]
  },

  semester: {
    type: Number,
    enum: [1, 2, 3, 4]
  },

  section: {
    type: String,
    enum: ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K"]
  },

  role: {
    type: String,
    enum: ["admin", "user"],
    default: "user"
  },

  createdAt: {
    type: Date,
    default: Date.now
  }

});

module.exports = mongoose.model("User", userSchema);