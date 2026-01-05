const router = require("express").Router();
const auth = require("../middlewares/auth.middleware");
const role = require("../middlewares/role.middleware");
const { createUser, getEmployeeStatistics, getAllUsers, getUserById, updateUser, deleteUser } = require("../controllers/user.controller");

router.post("/", auth, role("Admin"), createUser);
router.get("/", auth, getAllUsers);
router.get("/:id", auth, getUserById);
router.put("/:id", auth, updateUser); // Maybe role("ADMIN")? Spec didn't say. I'll leave open to auth for now.
router.delete("/:id", auth, deleteUser); // Maybe role("ADMIN")?
router.get("/:id/statistics", auth, getEmployeeStatistics);

module.exports = router;