const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    // ======================================================
    // BASIC ACCOUNT INFORMATION
    // ======================================================

    name: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    password: {
      type: String,
      required: true,
      minlength: 6,
    },

    role: {
      type: String,
      enum: ["customer", "creator", "admin"],
      default: "customer",
    },

    // ======================================================
    // CREATOR PROFILE
    // These fields are mainly used when role === "creator"
    // ======================================================

    profileImage: {
      type: String,
      default: "",
      trim: true,
    },

    specialty: {
      type: String,
      default: "Food Content Creator",
      trim: true,
    },

    experience: {
      type: String,
      default: "",
      trim: true,
    },

    location: {
      type: String,
      default: "",
      trim: true,
    },

    bio: {
      type: String,
      default: "",
      trim: true,
      maxlength: 500,
    },

    rating: {
      type: Number,
      default: 0,
      min: 0,
      max: 5,
    },

    instagram: {
      type: String,
      default: "",
      trim: true,
    },

    phone: {
      type: String,
      default: "",
      trim: true,
    },

    // ======================================================
    // CREATOR AVAILABILITY
    // ======================================================

    isAvailable: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model(
  "User",
  userSchema
);