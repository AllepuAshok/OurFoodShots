const express = require("express");

const {
  // Customer
  createBooking,
  getMyBookings,
  getBookingById,
  cancelBooking,

  // Admin
  getAllBookings,
  updateBookingStatus,
  getBookingStats,
  assignCreator,

  // Creator
  getCreatorBookings,
  getCreatorStats,
  updateCreatorBookingStatus,
} = require("../controllers/bookingController");

const {
  protect,
  adminOnly,
  creatorOnly,
} = require("../middleware/authMiddleware");

const router = express.Router();

// ======================================================
// CUSTOMER ROUTES
// ======================================================

// Create booking
// POST /api/bookings
router.post(
  "/",
  protect,
  createBooking
);

// Get logged-in customer's bookings
// GET /api/bookings/my
router.get(
  "/my",
  protect,
  getMyBookings
);

// Cancel customer's booking
// PATCH /api/bookings/:id/cancel
router.patch(
  "/:id/cancel",
  protect,
  cancelBooking
);

// ======================================================
// ADMIN ROUTES
// ======================================================

// Admin dashboard statistics
// GET /api/bookings/admin/stats
router.get(
  "/admin/stats",
  protect,
  adminOnly,
  getBookingStats
);

// Get all bookings
// GET /api/bookings/admin/all
router.get(
  "/admin/all",
  protect,
  adminOnly,
  getAllBookings
);

// Update booking status
// PATCH /api/bookings/admin/:id/status
router.patch(
  "/admin/:id/status",
  protect,
  adminOnly,
  updateBookingStatus
);

// Assign creator to booking
// PATCH /api/bookings/admin/:id/assign-creator
router.patch(
  "/admin/:id/assign-creator",
  protect,
  adminOnly,
  assignCreator
);

// ======================================================
// CREATOR ROUTES
// ======================================================

// Creator dashboard statistics
// GET /api/bookings/creator/stats
router.get(
  "/creator/stats",
  protect,
  creatorOnly,
  getCreatorStats
);

// Get bookings assigned to logged-in creator
// GET /api/bookings/creator/my
router.get(
  "/creator/my",
  protect,
  creatorOnly,
  getCreatorBookings
);

// Creator updates shoot status
// PATCH /api/bookings/creator/:id/status
router.patch(
  "/creator/:id/status",
  protect,
  creatorOnly,
  updateCreatorBookingStatus
);

// ======================================================
// SINGLE CUSTOMER BOOKING
// IMPORTANT: KEEP THIS ROUTE LAST
// ======================================================

// GET /api/bookings/:id
router.get(
  "/:id",
  protect,
  getBookingById
);

module.exports = router;