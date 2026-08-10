const bcrypt = require("bcryptjs");
const User = require("../models/User");

// ======================================================
// HELPER - SAFE STRING
// ======================================================

const cleanString = (value) => {
  return typeof value === "string"
    ? value.trim()
    : "";
};

// ======================================================
// GET ALL CREATORS
// GET /api/users/creators
// PUBLIC
// ======================================================

const getAllCreators = async (req, res) => {
  try {
    const creators = await User.find({
      role: "creator",
    })
      .select(
        "_id name email role profileImage specialty experience location bio rating instagram phone isAvailable createdAt"
      )
      .sort({ name: 1 });

    return res.status(200).json({
      success: true,
      count: creators.length,
      creators,
    });
  } catch (error) {
    console.error(
      "Get Creators Error:",
      error
    );

    return res.status(500).json({
      success: false,
      message: "Unable to get creators",
    });
  }
};

// ======================================================
// CREATE CREATOR
// POST /api/users/creators
// ADMIN ONLY
// ======================================================

const createCreator = async (req, res) => {
  try {
    const {
      name,
      email,
      password,

      profileImage,
      specialty,
      experience,
      location,
      bio,
      rating,
      instagram,
      phone,
      isAvailable,
    } = req.body;

    // ==================================================
    // REQUIRED FIELDS
    // ==================================================

    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message:
          "Name, email and password are required",
      });
    }

    const cleanName = cleanString(name);

    const cleanEmail = cleanString(
      email
    ).toLowerCase();

    // ==================================================
    // NAME VALIDATION
    // ==================================================

    if (cleanName.length < 2) {
      return res.status(400).json({
        success: false,
        message:
          "Name must be at least 2 characters",
      });
    }

    // ==================================================
    // EMAIL VALIDATION
    // ==================================================

    const emailPattern =
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(cleanEmail)) {
      return res.status(400).json({
        success: false,
        message:
          "Please enter a valid email address",
      });
    }

    // ==================================================
    // PASSWORD VALIDATION
    // ==================================================

    if (password.length < 6) {
      return res.status(400).json({
        success: false,
        message:
          "Password must be at least 6 characters",
      });
    }

    // ==================================================
    // RATING VALIDATION
    // ==================================================

    let creatorRating = 0;

    if (
      rating !== undefined &&
      rating !== null &&
      rating !== ""
    ) {
      creatorRating = Number(rating);

      if (
        Number.isNaN(creatorRating) ||
        creatorRating < 0 ||
        creatorRating > 5
      ) {
        return res.status(400).json({
          success: false,
          message:
            "Rating must be between 0 and 5",
        });
      }
    }

    // ==================================================
    // CHECK EXISTING USER
    // ==================================================

    const existingUser =
      await User.findOne({
        email: cleanEmail,
      });

    if (existingUser) {
      return res.status(409).json({
        success: false,
        message:
          "An account with this email already exists",
      });
    }

    // ==================================================
    // HASH PASSWORD
    // ==================================================

    const salt = await bcrypt.genSalt(10);

    const hashedPassword =
      await bcrypt.hash(
        password,
        salt
      );

    // ==================================================
    // CREATE CREATOR
    // ==================================================

    const creator = await User.create({
      name: cleanName,

      email: cleanEmail,

      password: hashedPassword,

      role: "creator",

      profileImage:
        cleanString(profileImage),

      specialty:
        cleanString(specialty) ||
        "Food Content Creator",

      experience:
        cleanString(experience),

      location:
        cleanString(location),

      bio:
        cleanString(bio),

      rating: creatorRating,

      instagram:
        cleanString(instagram),

      phone:
        cleanString(phone),

      isAvailable:
        typeof isAvailable === "boolean"
          ? isAvailable
          : true,
    });

    // ==================================================
    // RESPONSE
    // ==================================================

    return res.status(201).json({
      success: true,

      message:
        "Creator account created successfully",

      creator: {
        _id: creator._id,

        name: creator.name,

        email: creator.email,

        role: creator.role,

        profileImage:
          creator.profileImage,

        specialty:
          creator.specialty,

        experience:
          creator.experience,

        location:
          creator.location,

        bio: creator.bio,

        rating:
          creator.rating,

        instagram:
          creator.instagram,

        phone:
          creator.phone,

        isAvailable:
          creator.isAvailable,

        createdAt:
          creator.createdAt,
      },
    });
  } catch (error) {
    console.error(
      "Create Creator Error:",
      error
    );

    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message:
          "An account with this email already exists",
      });
    }

    return res.status(500).json({
      success: false,
      message:
        "Unable to create creator account",
    });
  }
};

// ======================================================
// UPDATE CREATOR
// PATCH /api/users/creators/:id
// ADMIN ONLY
// ======================================================

const updateCreator = async (req, res) => {
  try {
    const creator = await User.findOne({
      _id: req.params.id,
      role: "creator",
    });

    if (!creator) {
      return res.status(404).json({
        success: false,
        message: "Creator not found",
      });
    }

    const {
      name,
      email,
      password,

      profileImage,
      specialty,
      experience,
      location,
      bio,
      rating,
      instagram,
      phone,
      isAvailable,
    } = req.body;

    // ==================================================
    // NAME
    // ==================================================

    if (name !== undefined) {
      const cleanName =
        cleanString(name);

      if (cleanName.length < 2) {
        return res.status(400).json({
          success: false,
          message:
            "Name must be at least 2 characters",
        });
      }

      creator.name = cleanName;
    }

    // ==================================================
    // EMAIL
    // ==================================================

    if (email !== undefined) {
      const cleanEmail =
        cleanString(
          email
        ).toLowerCase();

      const emailPattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (
        !emailPattern.test(cleanEmail)
      ) {
        return res.status(400).json({
          success: false,
          message:
            "Please enter a valid email address",
        });
      }

      const existingUser =
        await User.findOne({
          email: cleanEmail,

          _id: {
            $ne: creator._id,
          },
        });

      if (existingUser) {
        return res.status(409).json({
          success: false,
          message:
            "An account with this email already exists",
        });
      }

      creator.email = cleanEmail;
    }

    // ==================================================
    // OPTIONAL NEW PASSWORD
    // ==================================================

    if (
      password !== undefined &&
      password !== ""
    ) {
      if (password.length < 6) {
        return res.status(400).json({
          success: false,
          message:
            "Password must be at least 6 characters",
        });
      }

      const salt =
        await bcrypt.genSalt(10);

      creator.password =
        await bcrypt.hash(
          password,
          salt
        );
    }

    // ==================================================
    // CREATOR PROFILE
    // ==================================================

    if (profileImage !== undefined) {
      creator.profileImage =
        cleanString(profileImage);
    }

    if (specialty !== undefined) {
      creator.specialty =
        cleanString(specialty) ||
        "Food Content Creator";
    }

    if (experience !== undefined) {
      creator.experience =
        cleanString(experience);
    }

    if (location !== undefined) {
      creator.location =
        cleanString(location);
    }

    if (bio !== undefined) {
      creator.bio =
        cleanString(bio);
    }

    if (instagram !== undefined) {
      creator.instagram =
        cleanString(instagram);
    }

    if (phone !== undefined) {
      creator.phone =
        cleanString(phone);
    }

    // ==================================================
    // RATING
    // ==================================================

    if (
      rating !== undefined &&
      rating !== ""
    ) {
      const creatorRating =
        Number(rating);

      if (
        Number.isNaN(creatorRating) ||
        creatorRating < 0 ||
        creatorRating > 5
      ) {
        return res.status(400).json({
          success: false,
          message:
            "Rating must be between 0 and 5",
        });
      }

      creator.rating =
        creatorRating;
    }

    // ==================================================
    // AVAILABILITY
    // ==================================================

    if (
      typeof isAvailable === "boolean"
    ) {
      creator.isAvailable =
        isAvailable;
    }

    await creator.save();

    // ==================================================
    // RESPONSE
    // ==================================================

    return res.status(200).json({
      success: true,

      message:
        "Creator updated successfully",

      creator: {
        _id: creator._id,

        name: creator.name,

        email: creator.email,

        role: creator.role,

        profileImage:
          creator.profileImage,

        specialty:
          creator.specialty,

        experience:
          creator.experience,

        location:
          creator.location,

        bio: creator.bio,

        rating:
          creator.rating,

        instagram:
          creator.instagram,

        phone:
          creator.phone,

        isAvailable:
          creator.isAvailable,

        createdAt:
          creator.createdAt,

        updatedAt:
          creator.updatedAt,
      },
    });
  } catch (error) {
    console.error(
      "Update Creator Error:",
      error
    );

    if (error.name === "CastError") {
      return res.status(400).json({
        success: false,
        message:
          "Invalid creator ID",
      });
    }

    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message:
          "An account with this email already exists",
      });
    }

    return res.status(500).json({
      success: false,
      message:
        "Unable to update creator",
    });
  }
};

// ======================================================
// DELETE CREATOR
// DELETE /api/users/creators/:id
// ADMIN ONLY
// ======================================================

const deleteCreator = async (req, res) => {
  try {
    const creator = await User.findOne({
      _id: req.params.id,
      role: "creator",
    });

    if (!creator) {
      return res.status(404).json({
        success: false,
        message:
          "Creator not found",
      });
    }

    await creator.deleteOne();

    return res.status(200).json({
      success: true,

      message:
        "Creator deleted successfully",
    });
  } catch (error) {
    console.error(
      "Delete Creator Error:",
      error
    );

    if (error.name === "CastError") {
      return res.status(400).json({
        success: false,
        message:
          "Invalid creator ID",
      });
    }

    return res.status(500).json({
      success: false,

      message:
        "Unable to delete creator",
    });
  }
};

// ======================================================
// EXPORT
// ======================================================
// GET MY PROFILE
// GET /api/users/profile
// CREATOR ONLY
// ======================================================

const getMyProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select("-password");

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    return res.status(200).json({
      success: true,
      user,
    });

  } catch (error) {
    console.error("Get Profile Error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch profile",
    });
  }
};

// ======================================================
// UPDATE MY PROFILE
// PATCH /api/users/profile
// CREATOR ONLY
// ======================================================

const updateMyProfile = async (req, res) => {
  try {

    const user = await User.findById(req.user._id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    user.name = cleanString(req.body.name) || user.name;

    user.specialty =
      cleanString(req.body.specialty) ||
      user.specialty;

    user.experience =
      cleanString(req.body.experience) ||
      user.experience;

    user.location =
      cleanString(req.body.location) ||
      user.location;

    user.bio =
      cleanString(req.body.bio) ||
      user.bio;

    user.instagram =
      cleanString(req.body.instagram) ||
      user.instagram;

    user.phone =
      cleanString(req.body.phone) ||
      user.phone;

    if (typeof req.body.isAvailable === "boolean") {
      user.isAvailable = req.body.isAvailable;
    }

    if (req.file) {
      user.profileImage = `/uploads/${req.file.filename}`;
    }

    await user.save();

    return res.status(200).json({
      success: true,
      message: "Profile updated successfully",
      user,
    });

  } catch (error) {
    console.error("Update Profile Error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to update profile",
    });
  }
};
// ======================================================

module.exports = {
  getAllCreators,
  createCreator,
  updateCreator,
  deleteCreator,
  getMyProfile,
  updateMyProfile,
};