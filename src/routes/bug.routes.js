const express = require("express");
const router = express.Router();
const bugController = require("../controllers/bug.controller");
const verifyToken = require("../middlewares/auth.middleware");

router.get("/", verifyToken, bugController.getAllBugs);
router.get("/:id", verifyToken, bugController.getBugById);
router.post("/", verifyToken, bugController.createBug);
router.put("/:id", verifyToken, bugController.updateBug);
router.delete("/:id", verifyToken, bugController.deleteBug);

module.exports = router;