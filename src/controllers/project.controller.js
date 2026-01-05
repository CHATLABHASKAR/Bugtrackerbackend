const Project = require("../modules/project.model");
const User = require("../modules/user.model");
const { sendMail } = require("../services/mail.service");

/**
 * ADMIN creates project
 */
exports.createProject = async (req, res) => {
  try {
    const { name, description } = req.body;

    if (!name) {
      return res.status(400).json({ message: "Project name is required" });
    }

    const project = await Project.create({
      name,
      description,
      createdBy: req.user.id,
    });

    res.status(201).json({
      message: "Project created successfully",
      project,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

/**
 * ADMIN / MANAGER assigns developer
 */
exports.assignDeveloper = async (req, res) => {
  try {
    const { projectId, developerId } = req.body;

    if (!projectId || !developerId) {
      return res.status(400).json({
        message: "projectId and developerId are required",
      });
    }

    const developer = await User.findById(developerId);
    if (!developer || developer.role !== "Developer") {
      return res.status(400).json({ message: "Invalid developer" });
    }

    const project = await Project.findById(projectId);
    if (!project) {
      return res.status(404).json({ message: "Project not found" });
    }

    const alreadyAssigned = project.assignedDevelopers
      .map(id => id.toString())
      .includes(developerId);

    if (alreadyAssigned) {
      return res.status(400).json({
        message: "Developer already assigned to this project",
      });
    }

    project.assignedDevelopers.push(developerId);
    project.status = "IN_PROGRESS";
    await project.save();

    try {
      await sendMail({
        to: developer.email,
        subject: "New Project Assigned",
        text: `You have been assigned to project: ${project.name}`,
      });
    } catch (e) {}

    res.json({
      message: "Developer assigned successfully",
      project,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

/**
 * GET ALL PROJECTS
 */
exports.getAllProjects = async (req, res) => {
  try {
    let filter = {};

    if (req.user.role === "DEVELOPER") {
      filter.assignedDevelopers = req.user.id;
    }

    const projects = await Project.find(filter)
      .populate("createdBy", "name email role")
      .populate("assignedDevelopers", "name email role")
      .sort({ createdAt: -1 });

    res.json({
      message: "Projects fetched successfully",
      count: projects.length,
      projects,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

/**
 * GET PROJECT BY ID
 */
exports.getProjectById = async (req, res) => {
  try {
    const project = await Project.findById(req.params.id)
      .populate("createdBy", "name email role")
      .populate("assignedDevelopers", "name email role");

    if (!project) {
      return res.status(404).json({ message: "Project not found" });
    }

    if (
      req.user.role === "DEVELOPER" &&
      !project.assignedDevelopers.some(
        d => d._id.toString() === req.user.id
      )
    ) {
      return res.status(403).json({ message: "Access denied" });
    }

    res.json({ project });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

/**
 * UPDATE PROJECT
 */
exports.updateProject = async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);
    if (!project) {
      return res.status(404).json({ message: "Project not found" });
    }

    Object.assign(project, req.body);
    await project.save();

    res.json({ message: "Project updated successfully", project });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

/**
 * DELETE PROJECT
 */
exports.deleteProject = async (req, res) => {
  try {
    const project = await Project.findByIdAndDelete(req.params.id);
    if (!project) {
      return res.status(404).json({ message: "Project not found" });
    }

    res.json({ message: "Project deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};
