const mongoose = require("mongoose");

const formTemplateSchema = new mongoose.Schema({
  name: String,
  entityType: {
    type: String,
    enum: ["user", "project", "module", "task", "bug"]
  },

  description: String,

  isActive: {
    type: Boolean,
    default: true
  },

  fields: [
    {
      name: String,
      type: String,
      label: String,
      placeholder: String,
      required: Boolean,
      colSpan: Number,
      options: Array,
      optionsEndpoint: String,
      validation: Object
    }
  ],

  gridCols: Number,
  submitLabel: String,
  cancelLabel: String,
  icon: String,
  iconColor: String

}, { timestamps: true });

module.exports = mongoose.model("FormTemplate", formTemplateSchema);
