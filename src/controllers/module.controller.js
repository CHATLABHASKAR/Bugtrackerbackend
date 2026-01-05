const Module = require("../modules/module.model");
const Project = require("../modules/project.model");

// Get all modules for a project
exports.getModulesByProject = async (req, res) => {
    try {
        const { projectId } = req.params;
        const modules = await Module.find({ projectId });
        res.status(200).json(modules);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Create a new module
exports.createModule = async (req, res) => {
    try {
        const { projectId } = req.params;
        const { name, description, status } = req.body;

        const project = await Project.findById(projectId);
        if (!project) {
            return res.status(404).json({ message: "Project not found" });
        }

        const newModule = new Module({
            projectId,
            name,
            description,
            status
        });

        const savedModule = await newModule.save();
        res.status(201).json(savedModule);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// Update a module
exports.updateModule = async (req, res) => {
    try {
        const { moduleId } = req.params;
        const { name, description, status } = req.body;

        const updatedModule = await Module.findByIdAndUpdate(
            moduleId,
            { name, description, status },
            { new: true }
        );

        if (!updatedModule) {
            return res.status(404).json({ message: "Module not found" });
        }

        res.status(200).json(updatedModule);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// Delete a module
exports.deleteModule = async (req, res) => {
    try {
        const { moduleId } = req.params;

        // Check if there are tasks associated with this module? 
        // For now, adhering to simple delete as per spec.

        const deletedModule = await Module.findByIdAndDelete(moduleId);

        if (!deletedModule) {
            return res.status(404).json({ message: "Module not found" });
        }

        res.status(200).json({ success: true, message: "Deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
