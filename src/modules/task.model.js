const mongoose = require("mongoose");

const taskSchema = new mongoose.Schema({
  projectId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Project",
    required: true
  },

  moduleId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Module"
  },

  title: {
    type: String,
    required: true
  },

  description: String,

  assignedTo: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },

  status: {
    type: String,
    enum: ["Pending", "In Progress", "Completed", "Blocked"],
    default: "Pending"
  },

  priority: {
    type: String,
    enum: ["Low", "Medium", "High", "Critical"],
    default: "Medium"
  },

  startDate: Date,
  endDate: Date

}, { timestamps: true });

module.exports = mongoose.model("Task", taskSchema);
