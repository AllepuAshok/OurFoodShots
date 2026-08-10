const express = require("express");

const {
  registerUser,
  loginUser,
} = require("../controllers/authController");

const router = express.Router();

// ======================================================
// AUTHENTICATION ROUTES
// ======================================================

// ======================================================
// REGISTER
// POST /api/auth/register
//
// Public registration.
// IMPORTANT:
// The registerUser controller should always create
// public registrations with role = "customer".
// ======================================================

router.post(
  "/register",
  registerUser
);

// ======================================================
// LOGIN
// POST /api/auth/login
//
// Used by:
// - Customer
// - Creator
// - Admin
//
// Role-based redirection is handled by the frontend.
// ======================================================

router.post(
  "/login",
  loginUser
);

// ======================================================
// EXPORT ROUTER
// ======================================================

module.exports = router;