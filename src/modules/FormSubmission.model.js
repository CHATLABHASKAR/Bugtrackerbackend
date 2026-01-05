const mongoose = require("mongoose");

const formSubmissionSchema = new mongoose.Schema({
  templateId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "FormTemplate"
  },

  entityType: String,

  formData: Object,

  submittedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  },

  status: {
    type: String,
    default: "completed"
  }

}, { timestamps: true });

module.exports = mongoose.model("FormSubmission", formSubmissionSchema);
