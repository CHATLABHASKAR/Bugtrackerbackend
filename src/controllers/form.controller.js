const FormTemplate = require("../modules/FormTemplate.model");
const FormSubmission = require("../modules/FormSubmission.model");
const User = require("../modules/user.model");
const Project = require("../modules/project.model");
const Task = require("../modules/task.model");

// GET /forms/templates
exports.getTemplates = async (req, res) => {
    try {
        const { entityType, isActive } = req.query;
        const filter = {};
        if (entityType) filter.entityType = entityType;
        if (isActive !== undefined) filter.isActive = isActive === "true";

        const templates = await FormTemplate.find(filter);
        res.status(200).json(templates);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// GET /forms/templates/:id
exports.getTemplateById = async (req, res) => {
    try {
        const template = await FormTemplate.findById(req.params.id);
        if (!template) {
            return res.status(404).json({ message: "Template not found" });
        }
        res.status(200).json(template);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// GET /forms/templates/entity/:entityType
exports.getTemplateByEntityType = async (req, res) => {
    try {
        const template = await FormTemplate.findOne({ entityType: req.params.entityType, isActive: true });
        if (!template) {
            return res.status(404).json({ message: "Template not found" });
        }
        res.status(200).json(template);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// POST /forms/templates
exports.createTemplate = async (req, res) => {
    try {
        const newTemplate = new FormTemplate(req.body);
        const savedTemplate = await newTemplate.save();
        res.status(201).json(savedTemplate);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// PUT /forms/templates/:id
exports.updateTemplate = async (req, res) => {
    try {
        const updatedTemplate = await FormTemplate.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!updatedTemplate) {
            return res.status(404).json({ message: "Template not found" });
        }
        res.status(200).json(updatedTemplate);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// DELETE /forms/templates/:id
exports.deleteTemplate = async (req, res) => {
    try {
        const deletedTemplate = await FormTemplate.findByIdAndDelete(req.params.id);
        if (!deletedTemplate) {
            return res.status(404).json({ message: "Template not found" });
        }
        res.status(200).json({ success: true, message: "Deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// GET /forms/fields/:fieldName/options
exports.getFieldOptions = async (req, res) => {
    try {
        const { fieldName } = req.params;
        const { entityType, role } = req.query;
        let options = [];

        if (fieldName === "assignedTo" || fieldName === "managerId" || fieldName === "reportedBy") {
            const filter = {};
            if (role) filter.role = role;
            const users = await User.find(filter).select("name role");
            options = users.map(u => ({ value: u._id, label: `${u.name} (${u.role})` }));
        } else if (fieldName === "projectId") {
            const projects = await Project.find({}).select("title");
            options = projects.map(p => ({ value: p._id, label: p.title }));
        }

        res.status(200).json({ fieldName, options });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// POST /forms/validate
exports.validateFormData = async (req, res) => {
    try {
        // Simple validation logic or specific library usage
        // For now returning valid true as mock
        res.status(200).json({ valid: true, errors: [] });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// GET /forms/submissions
exports.getSubmissions = async (req, res) => {
    try {
        const submissions = await FormSubmission.find(req.query);
        res.status(200).json(submissions);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// GET /forms/submissions/:id
exports.getSubmissionById = async (req, res) => {
    try {
        const submission = await FormSubmission.findById(req.params.id);
        if (!submission) {
            return res.status(404).json({ message: "Submission not found" });
        }
        res.status(200).json(submission);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};