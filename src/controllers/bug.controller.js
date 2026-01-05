const Bug = require("../modules/bug.model");

// Get all bugs
exports.getAllBugs = async (req, res) => {
    try {
        const { taskId, assignedTo, status, severity, reportedBy } = req.query;
        const filter = {};

        if (taskId) filter.taskId = taskId;
        if (assignedTo) filter.assignedTo = assignedTo;
        if (status) filter.status = status;
        if (severity) filter.severity = severity;
        if (reportedBy) filter.reportedBy = reportedBy;

        const bugs = await Bug.find(filter)
            .populate("taskId", "title projectId")
            .populate("assignedTo", "name email")
            .populate("reportedBy", "name email")
            .sort({ createdAt: -1 });

        res.status(200).json(bugs);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get bug by ID
exports.getBugById = async (req, res) => {
    try {
        const bug = await Bug.findById(req.params.id)
            .populate("taskId", "title projectId")
            .populate("assignedTo", "name email")
            .populate("reportedBy", "name email");

        if (!bug) {
            return res.status(404).json({ message: "Bug not found" });
        }
        res.status(200).json(bug);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Create a new bug
exports.createBug = async (req, res) => {
    try {
        const { taskId, title, description, severity, assignedTo, reportedBy, status, startDate, endDate, attachments } = req.body;

        const newBug = new Bug({
            taskId,
            title,
            description,
            severity,
            assignedTo,
            reportedBy,
            status,
            startDate,
            endDate,
            attachments
        });

        const savedBug = await newBug.save();
        res.status(201).json(savedBug);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// Update a bug
exports.updateBug = async (req, res) => {
    try {
        const updates = req.body;
        const bug = await Bug.findByIdAndUpdate(req.params.id, updates, { new: true });

        if (!bug) {
            return res.status(404).json({ message: "Bug not found" });
        }
        res.status(200).json(bug);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// Delete a bug
exports.deleteBug = async (req, res) => {
    try {
        const bug = await Bug.findByIdAndDelete(req.params.id);
        if (!bug) {
            return res.status(404).json({ message: "Bug not found" });
        }
        res.status(200).json({ success: true, message: "Deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};