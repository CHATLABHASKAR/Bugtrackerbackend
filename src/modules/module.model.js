const mongoose = require("mongoose");

const moduleSchema = new mongoose.Schema({
  projectId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Project",
    required: true
  },

  name: {
    type: String,
    required: true
  },

  description: String,

  status: {
    type: String,
    enum: ["Planning", "Active", "Completed"],
    default: "Planning"
  }

}, { timestamps: true });

module.exports = mongoose.model("Module", moduleSchema);
