const express = require("express");
const router = express.Router();
const formController = require("../controllers/form.controller");
const verifyToken = require("../middlewares/auth.middleware");

router.get("/templates", verifyToken, formController.getTemplates);
router.get("/templates/entity/:entityType", verifyToken, formController.getTemplateByEntityType);
router.get("/templates/:id", verifyToken, formController.getTemplateById);
router.post("/templates", verifyToken, formController.createTemplate);
router.put("/templates/:id", verifyToken, formController.updateTemplate);
router.delete("/templates/:id", verifyToken, formController.deleteTemplate);
router.get("/fields/:fieldName/options", verifyToken, formController.getFieldOptions);
router.post("/validate", verifyToken, formController.validateFormData);
router.get("/submissions", verifyToken, formController.getSubmissions);
router.get("/submissions/:id", verifyToken, formController.getSubmissionById);

module.exports = router;