const mongoose = require("mongoose");
const passportLocalMongoose = require("passport-local-mongoose").default || require("passport-local-mongoose");

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    trim: true
  },

  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true
  },

  phone: {
    type: String,
  },

  // 🎯 NEW: Academic Info
  branch: {
    type: String, 
    enum: ["CSE", "SEMICONDUCTOR", "MECH", "CIVIL", "BBA" , "BCA" , "BIOENGINEERING"],
    // required: true
  },

  year: {
    type: Number,
    enum: [1, 2, 3, 4],
    // required: true
  },

  section: {
    type: String,
    enum: ["A","B","C","D","E","F","G","H","I","J"],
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

// ✅ MUST be a FUNCTION
userSchema.plugin(passportLocalMongoose, {
  usernameField: "email"
});

module.exports = mongoose.model("User", userSchema);



