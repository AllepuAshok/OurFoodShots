const express = require("express");

const {
  getAllCreators,
  createCreator,
  updateCreator,
  deleteCreator,
  getMyProfile,
  updateMyProfile,
} = require("../controllers/userController");

const {
  protect,
  adminOnly,
  creatorOnly,
} = require("../middleware/authMiddleware");

const upload = require("../middleware/uploadMiddleware");

const router = express.Router();

// ======================================================
// PUBLIC ROUTES
// ======================================================

// Get all creators
router.get(
  "/creators",
  getAllCreators
);

// ======================================================
// CREATOR PROFILE
// ======================================================

// Get logged-in creator profile
router.get(
  "/profile",
  protect,
  creatorOnly,
  getMyProfile
);

// Update logged-in creator profile
router.patch(
  "/profile",
  protect,
  creatorOnly,
  upload.single("profileImage"),
  updateMyProfile
);

// ======================================================
// ADMIN ROUTES
// ======================================================

// Create creator
router.post(
  "/creators",
  protect,
  adminOnly,
  createCreator
);

// Update creator
router.patch(
  "/creators/:id",
  protect,
  adminOnly,
  updateCreator
);

// Delete creator
router.delete(
  "/creators/:id",
  protect,
  adminOnly,
  deleteCreator
);

// ======================================================
// EXPORT
// ======================================================

module.exports = router;