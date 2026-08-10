const dns = require("dns");
dns.setServers(["8.8.8.8", "8.8.4.4"]);

const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const dotenv = require("dotenv");
const User = require("./models/User");

dotenv.config();
const resetPassword = async () => {
  try {
    console.log("Connecting to MongoDB...");

    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB connected successfully!");

    const email = "test12345@gmail.com";
    const newPassword = "Admin@123";

    const user = await User.findOne({
      email: email.toLowerCase(),
    });

    if (!user) {
      console.log("User not found!");
      await mongoose.connection.close();
      return;
    }

    console.log("User found:", user.name);
    console.log("Current role:", user.role);

    // Create new password hash
    const hashedPassword = await bcrypt.hash(
      newPassword,
      10
    );

    // Update directly in MongoDB
    await User.updateOne(
      { _id: user._id },
      {
        $set: {
          password: hashedPassword,
          role: "admin",
        },
      }
    );

    // Verify immediately
    const updatedUser = await User.findById(user._id);

    const passwordWorks = await bcrypt.compare(
      newPassword,
      updatedUser.password
    );

    console.log("==============================");
    console.log("Password reset successfully!");
    console.log("Email:", updatedUser.email);
    console.log("Role:", updatedUser.role);
    console.log(
      "Password verification:",
      passwordWorks ? "SUCCESS" : "FAILED"
    );
    console.log("==============================");

    await mongoose.connection.close();
  } catch (error) {
    console.error("Reset password error:", error);
  }
};

resetPassword();