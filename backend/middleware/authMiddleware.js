const jwt = require("jsonwebtoken");
const User = require("../models/User");

// ==========================================
// PROTECT ROUTE
// User must be logged in
// ==========================================
const protect = async (req, res, next) => {
  try {
    let token;

    // Get JWT token from Authorization header
    if (
      req.headers.authorization &&
      req.headers.authorization.startsWith("Bearer ")
    ) {
      token = req.headers.authorization.split(" ")[1];
    }

    // No token
    if (!token) {
      return res.status(401).json({
        success: false,
        message: "Not authorized. Please login.",
      });
    }

    // Check JWT secret
    if (!process.env.JWT_SECRET) {
      console.error("JWT_SECRET is missing from .env");

      return res.status(500).json({
        success: false,
        message: "Server configuration error.",
      });
    }

    // Verify JWT token
    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET
    );

    // Find logged-in user
    const user = await User.findById(decoded.id).select(
      "-password"
    );

    // User doesn't exist
    if (!user) {
      return res.status(401).json({
        success: false,
        message: "User not found. Please login again.",
      });
    }

    // Attach user to request
    req.user = user;

    next();
  } catch (error) {
    console.error("Auth Error:", error.message);

    // Token expired
    if (error.name === "TokenExpiredError") {
      return res.status(401).json({
        success: false,
        message: "Session expired. Please login again.",
      });
    }

    // Invalid token
    if (error.name === "JsonWebTokenError") {
      return res.status(401).json({
        success: false,
        message: "Invalid token. Please login again.",
      });
    }

    return res.status(401).json({
      success: false,
      message: "Authentication failed.",
    });
  }
};

// ==========================================
// ADMIN ONLY ROUTE
// ==========================================
const adminOnly = (req, res, next) => {
  try {
    // protect must run before adminOnly
    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: "Please login first.",
      });
    }

    // Check admin role
    if (req.user.role !== "admin") {
      return res.status(403).json({
        success: false,
        message: "Admin access only.",
      });
    }

    next();
  } catch (error) {
    console.error(
      "Admin Middleware Error:",
      error.message
    );

    return res.status(500).json({
      success: false,
      message: "Unable to verify admin access.",
    });
  }
};

// ==========================================
// CREATOR ONLY ROUTE
// ==========================================
const creatorOnly = (req, res, next) => {
  try {
    // protect must run before creatorOnly
    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: "Please login first.",
      });
    }

    // Check creator role
    if (req.user.role !== "creator") {
      return res.status(403).json({
        success: false,
        message: "Creator access only.",
      });
    }

    next();
  } catch (error) {
    console.error(
      "Creator Middleware Error:",
      error.message
    );

    return res.status(500).json({
      success: false,
      message: "Unable to verify creator access.",
    });
  }
};

// ==========================================
// EXPORT MIDDLEWARE
// ==========================================
module.exports = {
  protect,
  adminOnly,
  creatorOnly,
};