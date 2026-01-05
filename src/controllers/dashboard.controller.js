const Project = require("../modules/project.model");
const Task = require("../modules/task.model");
const Bug = require("../modules/bug.model");
const User = require("../modules/user.model");

// Get dashboard statistics
exports.getStats = async (req, res) => {
    try {
        const totalProjects = await Project.countDocuments();
        const activeProjects = await Project.countDocuments({ status: { $in: ["Active", "IN_PROGRESS"] } });
        const completedProjects = await Project.countDocuments({ status: "COMPLETED" });
        const inProgressProjects = await Project.countDocuments({ status: "IN_PROGRESS" });

        const totalTasks = await Task.countDocuments();
        const completedTasks = await Task.countDocuments({ status: "Completed" });
        const inProgressTasks = await Task.countDocuments({ status: "In Progress" });
        const pendingTasks = await Task.countDocuments({ status: "Pending" });

        const totalBugs = await Bug.countDocuments();
        const resolvedBugs = await Bug.countDocuments({ status: "Resolved" });
        const inProgressBugs = await Bug.countDocuments({ status: "In Progress" });
        const openBugs = await Bug.countDocuments({ status: "Open" });

        const totalWork = totalTasks + totalBugs;
        const completedWork = completedTasks + resolvedBugs;
        const inProgressWork = inProgressTasks + inProgressBugs;
        const pendingWork = pendingTasks + openBugs;

        const completionPercentage = totalWork > 0 ? Math.round((completedWork / totalWork) * 100) : 0;

        res.status(200).json({
            totalWork,
            completedWork,
            inProgressWork,
            pendingWork,
            completionPercentage,
            taskStats: {
                total: totalTasks,
                completed: completedTasks,
                inProgress: inProgressTasks,
                pending: pendingTasks
            },
            bugStats: {
                total: totalBugs,
                resolved: resolvedBugs,
                inProgress: inProgressBugs,
                open: openBugs
            },
            projectStats: {
                total: totalProjects,
                active: activeProjects,
                inProgress: inProgressProjects, // Assuming schema mapping
                completed: completedProjects
            }
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get team workload
exports.getWorkload = async (req, res) => {
    try {
        const users = await User.find({ role: { $in: ["Developer", "Tester"] } }).select("name email avatar");

        const workload = await Promise.all(users.map(async (user) => {
            const taskCount = await Task.countDocuments({ assignedTo: user._id, status: { $ne: "Completed" } });
            const bugCount = await Bug.countDocuments({ assignedTo: user._id, status: { $ne: "Resolved" } });

            return {
                id: user._id,
                name: user.name,
                avatar: user.avatar,
                taskCount,
                bugCount,
                totalWork: taskCount + bugCount
            };
        }));

        res.status(200).json(workload);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};