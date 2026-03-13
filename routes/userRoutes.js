const express = require("express");
const router = express.Router();

const {
  addUser,
  getUsers,
  deleteUser,
  updateUser
} = require("../controllers/userController");

const auth = require("../middleware/authMiddleware");
const role = require("../middleware/roleMiddleware");

// Get all users (admin + user)
router.get("/", auth, getUsers);
 
// ADMIN ONLY
router.post("/add-user", auth, role("admin"), addUser);
router.put("/:id", auth, role("admin"), updateUser);
router.delete("/:id", auth, role("admin"), deleteUser);

module.exports = router;
