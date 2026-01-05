const mongoose = require("mongoose");

const bugSchema = new mongoose.Schema({
  taskId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Task",
    required: true
  },

  title: {
    type: String,
    required: true
  },

  description: String,

  severity: {
    type: String,
    enum: ["Low", "Medium", "High", "Critical"],
    default: "Medium"
  },

  status: {
    type: String,
    enum: ["Open", "In Progress", "Resolved", "Closed"],
    default: "Open"
  },

  assignedTo: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },

  reportedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },

  attachments: [
    {
      name: String,
      url: String
    }
  ],

  startDate: Date,
  endDate: Date

}, { timestamps: true });

module.exports = mongoose.model("Bug", bugSchema);
