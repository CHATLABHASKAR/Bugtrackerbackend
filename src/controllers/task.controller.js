const Task = require("../modules/task.model");

// Get all tasks with filters
exports.getAllTasks = async (req, res) => {
    try {
        const { projectId, assignedTo, status, moduleId } = req.query;
        const filter = {};

        if (projectId) filter.projectId = projectId;
        if (assignedTo) filter.assignedTo = assignedTo;
        if (status) filter.status = status;
        if (moduleId) filter.moduleId = moduleId;

        const tasks = await Task.find(filter)
            .populate("assignedTo", "name email avatar") // Populate assigned user details if needed
            .sort({ createdAt: -1 });

        res.status(200).json(tasks);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get task by ID
exports.getTaskById = async (req, res) => {
    try {
        const task = await Task.findById(req.params.id)
            .populate("assignedTo", "name email avatar")
            .populate("projectId", "title")
            .populate("moduleId", "name");

        if (!task) {
            return res.status(404).json({ message: "Task not found" });
        }
        res.status(200).json(task);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Create a new task
exports.createTask = async (req, res) => {
    try {
        const { projectId, moduleId, title, description, assignedTo, priority, status, startDate, endDate } = req.body;

        const newTask = new Task({
            projectId,
            moduleId,
            title,
            description,
            assignedTo,
            priority,
            status,
            startDate,
            endDate
        });

        const savedTask = await newTask.save();
        res.status(201).json(savedTask);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// Update a task
exports.updateTask = async (req, res) => {
    try {
        const updates = req.body;
        const task = await Task.findByIdAndUpdate(req.params.id, updates, { new: true });

        if (!task) {
            return res.status(404).json({ message: "Task not found" });
        }
        res.status(200).json(task);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// Delete a task
exports.deleteTask = async (req, res) => {
    try {
        const task = await Task.findByIdAndDelete(req.params.id);
        if (!task) {
            return res.status(404).json({ message: "Task not found" });
        }
        res.status(200).json({ success: true, message: "Deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
