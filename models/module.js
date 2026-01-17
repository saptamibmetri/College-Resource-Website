const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const moduleSchema = new Schema(
  {
    modulename: {
      type: String,
      required: true,
      trim: true
    },
    subjectId: {
      type: Schema.Types.ObjectId,
      ref: "Subject",
      required: true
    }
  },
  {
    timestamps: true
  }
);

module.exports =
  mongoose.models.Module || mongoose.model("Module", moduleSchema);
