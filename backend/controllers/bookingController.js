const mongoose = require("mongoose");
const Booking = require("../models/Booking");
const User = require("../models/User");

// ======================================================
// HELPER - CHECK VALID MONGODB ID
// ======================================================

const isValidId = (id) => {
  return mongoose.Types.ObjectId.isValid(id);
};

// ======================================================
// CREATE BOOKING
// CUSTOMER
// ======================================================

const createBooking = async (req, res) => {
  try {
    const {
      service,
      creator,
      date,
      time,
      location,
      customer,
    } = req.body;

    if (
      !service ||
      !service.id ||
      !service.title ||
      service.price === undefined ||
      service.price === null
    ) {
      return res.status(400).json({
        success: false,
        message: "Service information is required",
      });
    }

    if (
      !creator ||
      !creator.creatorId ||
      !creator.name
    ) {
      return res.status(400).json({
        success: false,
        message: "Creator information is required",
      });
    }

    if (!date || !time || !location) {
      return res.status(400).json({
        success: false,
        message: "Date, time and location are required",
      });
    }

    if (
      !customer ||
      !customer.name ||
      !customer.restaurant ||
      !customer.email ||
      !customer.phone
    ) {
      return res.status(400).json({
        success: false,
        message: "Customer information is required",
      });
    }

    const booking = await Booking.create({
      user: req.user._id,

      service: {
        id: service.id,
        title: service.title,
        price: Number(service.price),
      },

      creator: {
        creatorId: creator.creatorId,
        name: creator.name,
        user: null,
      },

      date,
      time,
      location: location.trim(),

      customer: {
        name: customer.name.trim(),
        restaurant: customer.restaurant.trim(),
        email: customer.email.trim().toLowerCase(),
        phone: customer.phone.trim(),
        requirements:
          customer.requirements?.trim() || "",
      },

      status: "pending",
    });

    return res.status(201).json({
      success: true,
      message: "Booking created successfully",
      booking,
    });
  } catch (error) {
    console.error("Create Booking Error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to create booking",
    });
  }
};

// ======================================================
// GET LOGGED-IN CUSTOMER BOOKINGS
// CUSTOMER
// ======================================================

const getMyBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({
      user: req.user._id,
    })
      .populate(
        "creator.user",
        "name email role"
      )
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: bookings.length,
      bookings,
    });
  } catch (error) {
    console.error("Get My Bookings Error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to get your bookings",
    });
  }
};

// ======================================================
// GET SINGLE BOOKING
// CUSTOMER / ADMIN / ASSIGNED CREATOR
// ======================================================

const getBookingById = async (req, res) => {
  try {
    if (!isValidId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid booking ID",
      });
    }

    const booking = await Booking.findById(
      req.params.id
    )
      .populate("user", "name email role")
      .populate(
        "creator.user",
        "name email role"
      );

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: "Booking not found",
      });
    }

    const loggedInUserId =
      req.user._id.toString();

    const customerId =
      booking.user?._id?.toString();

    const creatorUserId =
      booking.creator?.user?._id?.toString();

    const isOwner =
      customerId === loggedInUserId;

    const isAdmin =
      req.user.role === "admin";

    const isAssignedCreator =
      req.user.role === "creator" &&
      creatorUserId === loggedInUserId;

    if (
      !isOwner &&
      !isAdmin &&
      !isAssignedCreator
    ) {
      return res.status(403).json({
        success: false,
        message:
          "You are not allowed to view this booking",
      });
    }

    return res.status(200).json({
      success: true,
      booking,
    });
  } catch (error) {
    console.error("Get Booking Error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to get booking",
    });
  }
};

// ======================================================
// CANCEL BOOKING
// CUSTOMER
// ======================================================

const cancelBooking = async (req, res) => {
  try {
    if (!isValidId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid booking ID",
      });
    }

    const booking = await Booking.findOne({
      _id: req.params.id,
      user: req.user._id,
    });

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: "Booking not found",
      });
    }

    if (booking.status === "cancelled") {
      return res.status(400).json({
        success: false,
        message: "Booking is already cancelled",
      });
    }

    if (booking.status === "completed") {
      return res.status(400).json({
        success: false,
        message:
          "Completed booking cannot be cancelled",
      });
    }

    if (booking.status === "in-progress") {
      return res.status(400).json({
        success: false,
        message:
          "Shoot is already in progress and cannot be cancelled",
      });
    }

    // Customer can cancel only pending or confirmed booking
    if (
      booking.status !== "pending" &&
      booking.status !== "confirmed"
    ) {
      return res.status(400).json({
        success: false,
        message:
          "This booking cannot be cancelled",
      });
    }

    booking.status = "cancelled";

    await booking.save();

    return res.status(200).json({
      success: true,
      message: "Booking cancelled successfully",
      booking,
    });
  } catch (error) {
    console.error("Cancel Booking Error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to cancel booking",
    });
  }
};

// ======================================================
// GET ALL BOOKINGS
// ADMIN
// ======================================================

const getAllBookings = async (req, res) => {
  try {
    const bookings = await Booking.find()
      .populate(
        "user",
        "name email role"
      )
      .populate(
        "creator.user",
        "name email role"
      )
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: bookings.length,
      bookings,
    });
  } catch (error) {
    console.error(
      "Get All Bookings Error:",
      error
    );

    return res.status(500).json({
      success: false,
      message: "Unable to get bookings",
    });
  }
};

// ======================================================
// UPDATE BOOKING STATUS
// ADMIN
// ======================================================

const updateBookingStatus = async (
  req,
  res
) => {
  try {
    if (!isValidId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid booking ID",
      });
    }

    const { status } = req.body;

    const allowedStatuses = [
      "pending",
      "confirmed",
      "in-progress",
      "completed",
      "cancelled",
    ];

    if (!status) {
      return res.status(400).json({
        success: false,
        message: "Status is required",
      });
    }

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid booking status",
      });
    }

    const booking = await Booking.findById(
      req.params.id
    );

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: "Booking not found",
      });
    }

    booking.status = status;

    await booking.save();

    await booking.populate(
      "creator.user",
      "name email role"
    );

    return res.status(200).json({
      success: true,
      message:
        "Booking status updated successfully",
      booking,
    });
  } catch (error) {
    console.error(
      "Update Booking Status Error:",
      error
    );

    return res.status(500).json({
      success: false,
      message:
        "Unable to update booking status",
    });
  }
};

// ======================================================
// BOOKING STATISTICS
// ADMIN
// ======================================================

const getBookingStats = async (
  req,
  res
) => {
  try {
    const [
      total,
      pending,
      confirmed,
      inProgress,
      completed,
      cancelled,
    ] = await Promise.all([
      Booking.countDocuments(),

      Booking.countDocuments({
        status: "pending",
      }),

      Booking.countDocuments({
        status: "confirmed",
      }),

      Booking.countDocuments({
        status: "in-progress",
      }),

      Booking.countDocuments({
        status: "completed",
      }),

      Booking.countDocuments({
        status: "cancelled",
      }),
    ]);

    return res.status(200).json({
      success: true,

      stats: {
        total,
        pending,
        confirmed,
        inProgress,
        completed,
        cancelled,
      },
    });
  } catch (error) {
    console.error(
      "Booking Stats Error:",
      error
    );

    return res.status(500).json({
      success: false,
      message:
        "Unable to get booking statistics",
    });
  }
};

// ======================================================
// ASSIGN CREATOR
// ADMIN
// ======================================================

const assignCreator = async (req, res) => {
  try {
    if (!isValidId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid booking ID",
      });
    }

    const {
      creatorUserId,
      creatorId,
      creatorName,
    } = req.body;

    if (!creatorUserId) {
      return res.status(400).json({
        success: false,
        message:
          "Creator user ID is required",
      });
    }

    if (!isValidId(creatorUserId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid creator user ID",
      });
    }

    const creatorUser = await User.findOne({
      _id: creatorUserId,
      role: "creator",
    }).select("name email role");

    if (!creatorUser) {
      return res.status(404).json({
        success: false,
        message:
          "Creator account not found",
      });
    }

    const booking = await Booking.findById(
      req.params.id
    );

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: "Booking not found",
      });
    }

    if (
      booking.status === "completed" ||
      booking.status === "cancelled"
    ) {
      return res.status(400).json({
        success: false,
        message:
          "Creator cannot be assigned to a completed or cancelled booking",
      });
    }

    booking.creator.user =
      creatorUser._id;

    // Keep frontend creator information
    if (creatorId) {
      booking.creator.creatorId =
        creatorId;
    }

    booking.creator.name =
      creatorName?.trim() ||
      creatorUser.name;

    await booking.save();

    await booking.populate(
      "creator.user",
      "name email role"
    );

    return res.status(200).json({
      success: true,
      message:
        "Creator assigned successfully",
      booking,
    });
  } catch (error) {
    console.error(
      "Assign Creator Error:",
      error
    );

    return res.status(500).json({
      success: false,
      message: "Unable to assign creator",
    });
  }
};

// ======================================================
// GET CREATOR BOOKINGS
// CREATOR
// ======================================================

const getCreatorBookings = async (
  req,
  res
) => {
  try {
    const bookings = await Booking.find({
      "creator.user": req.user._id,
    })
      .populate(
        "user",
        "name email role"
      )
      .populate(
        "creator.user",
        "name email role"
      )
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: bookings.length,
      bookings,
    });
  } catch (error) {
    console.error(
      "Get Creator Bookings Error:",
      error
    );

    return res.status(500).json({
      success: false,
      message:
        "Unable to get creator bookings",
    });
  }
};

// ======================================================
// CREATOR STATISTICS
// CREATOR
// ======================================================

const getCreatorStats = async (
  req,
  res
) => {
  try {
    const creatorFilter = {
      "creator.user": req.user._id,
    };

    const [
      total,
      pending,
      confirmed,
      inProgress,
      completed,
      cancelled,
    ] = await Promise.all([
      Booking.countDocuments(
        creatorFilter
      ),

      Booking.countDocuments({
        ...creatorFilter,
        status: "pending",
      }),

      Booking.countDocuments({
        ...creatorFilter,
        status: "confirmed",
      }),

      Booking.countDocuments({
        ...creatorFilter,
        status: "in-progress",
      }),

      Booking.countDocuments({
        ...creatorFilter,
        status: "completed",
      }),

      Booking.countDocuments({
        ...creatorFilter,
        status: "cancelled",
      }),
    ]);

    return res.status(200).json({
      success: true,

      stats: {
        total,
        assigned: total,
        pending,
        confirmed,
        upcoming: confirmed,
        inProgress,
        completed,
        cancelled,
      },
    });
  } catch (error) {
    console.error(
      "Creator Stats Error:",
      error
    );

    return res.status(500).json({
      success: false,
      message:
        "Unable to get creator statistics",
    });
  }
};

// ======================================================
// UPDATE CREATOR BOOKING STATUS
// CREATOR
// ======================================================

const updateCreatorBookingStatus = async (
  req,
  res
) => {
  try {
    if (!isValidId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid booking ID",
      });
    }

    const { status } = req.body;

    // Creator should only control actual shoot progress
    const allowedStatuses = [
      "in-progress",
      "completed",
    ];

    if (!status) {
      return res.status(400).json({
        success: false,
        message: "Status is required",
      });
    }

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message:
          "Creator can only mark a shoot as in-progress or completed",
      });
    }

    const booking = await Booking.findOne({
      _id: req.params.id,
      "creator.user": req.user._id,
    });

    if (!booking) {
      return res.status(404).json({
        success: false,
        message:
          "Booking not found or not assigned to you",
      });
    }

    if (booking.status === "cancelled") {
      return res.status(400).json({
        success: false,
        message:
          "Cancelled booking cannot be updated",
      });
    }

    if (booking.status === "completed") {
      return res.status(400).json({
        success: false,
        message:
          "Booking is already completed",
      });
    }

    // Creator should not start an unconfirmed booking
    if (
      status === "in-progress" &&
      booking.status !== "confirmed"
    ) {
      return res.status(400).json({
        success: false,
        message:
          "Only confirmed bookings can be started",
      });
    }

    // Complete only an in-progress shoot
    if (
      status === "completed" &&
      booking.status !== "in-progress"
    ) {
      return res.status(400).json({
        success: false,
        message:
          "Start the shoot before marking it completed",
      });
    }

    booking.status = status;

    await booking.save();

    await booking.populate(
      "user",
      "name email role"
    );

    await booking.populate(
      "creator.user",
      "name email role"
    );

    return res.status(200).json({
      success: true,
      message:
        status === "in-progress"
          ? "Shoot started successfully"
          : "Shoot completed successfully",
      booking,
    });
  } catch (error) {
    console.error(
      "Creator Status Update Error:",
      error
    );

    return res.status(500).json({
      success: false,
      message:
        "Unable to update shoot status",
    });
  }
};

// ======================================================
// EXPORT CONTROLLERS
// ======================================================

module.exports = {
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
};