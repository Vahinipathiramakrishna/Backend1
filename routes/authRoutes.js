const express = require("express");
const router = express.Router();

const { signup, login } = require("../controllers/authController");
const { auth0Login } = require("../controllers/auth0Controller");
const auth0Middleware = require("../middleware/auth0Middleware");

router.post("/signup", signup);
router.post("/login", login);

// 🔐 AUTH0 LOGIN
router.post("/auth0", auth0Middleware, auth0Login);

module.exports = router;
