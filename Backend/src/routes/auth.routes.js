const express = require("express");
const router = express.Router();

const {
  register,
  login,
  getMe
} = require("../controllers/auth.controller");

const { protect, authorize } = require("../middlewares/auth.middleware");

router.post("/register", register);
router.post("/login", login);
router.get("/me", protect, getMe);

// test route (admin only)
router.get("/admin-test", protect, authorize("admin"), (req, res) => {
  res.json({ success: true, message: "admin route working" });
});

module.exports = router;
