const express = require("express");
const router = express.Router({ mergeParams: true });
const moduleController = require("../controllers/module.controller");
// Assuming there is an auth middleware, if not I'll skip it for now or check other routes
// Checking other routes... auth.routes.js probably not, likely used in app.js or specific routes.
// user.routes.js likely uses middleware.

const verifyToken = require("../middlewares/auth.middleware");

router.get("/projects/:projectId/modules", verifyToken, moduleController.getModulesByProject);
router.post("/projects/:projectId/modules", verifyToken, moduleController.createModule);
router.put("/projects/:projectId/modules/:moduleId", verifyToken, moduleController.updateModule);
router.delete("/projects/:projectId/modules/:moduleId", verifyToken, moduleController.deleteModule);

module.exports = router;
