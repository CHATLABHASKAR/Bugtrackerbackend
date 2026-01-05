const mongoose = require("mongoose");

const projectSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true
    },
    description: String,

    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    assignedDevelopers: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
      }
    ],

    status: {
      type: String,
      enum: ["CREATED", "IN_PROGRESS", "COMPLETED"],
      default: "CREATED"
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Project", projectSchema);
