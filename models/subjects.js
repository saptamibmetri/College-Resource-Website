const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const subjectSchema = new Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },


    branch: {
      type: String,
      enum: ["CSE", "SEMICONDUCTOR", "MECH", "CIVIL", "BBA" , "BCA" , "BIOENGINEERING"],
      required: true
    },

    year: {
      type: Number,
      enum: [1, 2, 3, 4],
      required: true
    },

    icon: {
      type: String,
      default: "📘"
    },

    description: {
      type: String,
      trim: true,
      required: true
    }
  },
  { timestamps: true }
);

// ✅ Allow same subject name in different year/branch
subjectSchema.index({ name: 1, branch: 1, year: 1 }, { unique: true });

module.exports = mongoose.model("Subject", subjectSchema);