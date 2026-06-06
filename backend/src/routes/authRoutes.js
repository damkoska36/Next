const express = require("express");
const router = express.Router();

const {
  registerStudent,
  registerCompany,
  login,
  getMe,
} = require("../controllers/authController");

const authMiddleware = require("../middleware/authMiddleware");

// Public routes
router.post("/register/student", registerStudent);
router.post("/register/company", registerCompany);
router.post("/login", login);

// Protected route — requires valid JWT
router.get("/me", authMiddleware, getMe);

module.exports = router;
