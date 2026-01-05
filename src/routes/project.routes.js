const router = require("express").Router();
const auth = require("../middlewares/auth.middleware");
const role = require("../middlewares/role.middleware");

const {
  createProject,
  assignDeveloper,
  getAllProjects,
  getProjectById,
  updateProject,
  deleteProject,
} = require("../controllers/project.controller");

/**
 * =========================
 * PROJECT ROUTES
 * =========================
 */

// ADMIN → Create Project
router.post(
  "/",
  auth,
  role("Admin"),
  createProject
);

// ADMIN / MANAGER → Assign Developer
router.post(
  "/assign",
  auth,
  role("Admin", "Manager"),
  assignDeveloper
);

// ADMIN / MANAGER / DEVELOPER → Get All Projects
router.get(
  "/",
  auth,
  getAllProjects
);

// ADMIN / MANAGER / DEVELOPER → Get Project By ID
router.get(
  "/:id",
  auth,
  getProjectById
);

// ADMIN / MANAGER → Update Project
router.put(
  "/:id",
  auth,
  role("Admin", "Manager"),
  updateProject
);

// ADMIN → Delete Project
router.delete(
  "/:id",
  auth,
  role("Admin"),
  deleteProject
);

module.exports = router;
