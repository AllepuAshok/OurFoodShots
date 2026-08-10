import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  FaCamera,
  FaSave,
  FaInstagram,
  FaPhone,
  FaMapMarkerAlt,
  FaBriefcase,
  FaUser,
  FaArrowLeft,
} from "react-icons/fa";

function MyProfile() {
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [imagePreview, setImagePreview] = useState("");
  const [profileImage, setProfileImage] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    specialty: "",
    experience: "",
    location: "",
    phone: "",
    instagram: "",
    bio: "",
    isAvailable: true,
  });

  // ======================================================
  // LOAD PROFILE
  // ======================================================

  useEffect(() => {
    fetchProfile();
  }, []);

  async function fetchProfile() {
    try {
      const token = localStorage.getItem("token");

      if (!token) {
        console.log("No login token found");
        return;
      }

      const response = await fetch(
        "http://localhost:5000/api/users/profile",
        {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (!response.ok) {
        console.error(data.message);
        return;
      }

      const user = data.user;

      setFormData({
        name: user.name || "",
        specialty: user.specialty || "",
        experience: user.experience || "",
        location: user.location || "",
        phone: user.phone || "",
        instagram: user.instagram || "",
        bio: user.bio || "",
        isAvailable:
          typeof user.isAvailable === "boolean"
            ? user.isAvailable
            : true,
      });

      if (user.profileImage) {
        setImagePreview(
          `http://localhost:5000${user.profileImage}`
        );
      }
    } catch (error) {
      console.error(
        "Profile loading error:",
        error
      );
    }
  }

  // ======================================================
  // INPUT CHANGE
  // ======================================================

  const handleChange = (e) => {
    const {
      name,
      value,
      type,
      checked,
    } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]:
        type === "checkbox"
          ? checked
          : value,
    }));
  };

  // ======================================================
  // IMAGE CHANGE
  // ======================================================

  const handleImage = (e) => {
    const file = e.target.files?.[0];

    if (!file) {
      return;
    }

    if (!file.type.startsWith("image/")) {
      alert("Please select an image file.");
      return;
    }

    // Maximum 5 MB
    if (file.size > 5 * 1024 * 1024) {
      alert("Image must be less than 5 MB.");
      return;
    }

    setProfileImage(file);

    setImagePreview(
      URL.createObjectURL(file)
    );
  };

  // ======================================================
  // SAVE PROFILE
  // ======================================================

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const token =
        localStorage.getItem("token");

      if (!token) {
        alert("Please login again.");
        return;
      }

      const body = new FormData();

      body.append(
        "name",
        formData.name
      );

      body.append(
        "specialty",
        formData.specialty
      );

      body.append(
        "experience",
        formData.experience
      );

      body.append(
        "location",
        formData.location
      );

      body.append(
        "phone",
        formData.phone
      );

      body.append(
        "instagram",
        formData.instagram
      );

      body.append(
        "bio",
        formData.bio
      );

      body.append(
        "isAvailable",
        String(formData.isAvailable)
      );

      if (profileImage) {
        body.append(
          "profileImage",
          profileImage
        );
      }

      const response = await fetch(
        "http://localhost:5000/api/users/profile",
        {
          method: "PATCH",
          headers: {
            Authorization:
              `Bearer ${token}`,
          },
          body,
        }
      );

      const data = await response.json();

      if (!response.ok) {
        alert(
          data.message ||
            "Unable to update profile"
        );
        return;
      }

      alert(
        "Profile updated successfully!"
      );

      await fetchProfile();

      setProfileImage(null);
    } catch (error) {
      console.error(
        "Profile update error:",
        error
      );

      alert(
        "Unable to save profile."
      );
    } finally {
      setLoading(false);
    }
  };

  // ======================================================
  // BACK TO CREATOR DASHBOARD
  // ======================================================

  const handleBack = () => {
    navigate("/creator");
  };

  // ======================================================
  // PAGE
  // ======================================================

  return (
    <section className="min-h-screen bg-black text-white py-12 px-4 sm:px-6">

      <div className="max-w-5xl mx-auto">

        {/* ==================================================
            BACK BUTTON
        ================================================== */}

        <button
          type="button"
          onClick={handleBack}
          className="mb-6 inline-flex items-center gap-3 bg-yellow-400 text-black px-6 py-3 rounded-xl font-bold shadow-lg hover:bg-yellow-300 hover:scale-105 transition-all duration-300"
        >
          <FaArrowLeft />
          Back to Dashboard
        </button>

        {/* ==================================================
            PROFILE CONTAINER
        ================================================== */}

        <div className="bg-zinc-900 rounded-3xl border border-zinc-800 p-6 sm:p-10">

          {/* TITLE */}

          <div className="mb-10">

            <p className="text-yellow-400 font-semibold mb-2">
              CREATOR ACCOUNT
            </p>

            <h1 className="text-3xl sm:text-4xl font-bold">
              My{" "}
              <span className="text-yellow-400">
                Profile
              </span>
            </h1>

            <p className="text-gray-500 mt-3">
              Update your creator information
              and profile photo.
            </p>

          </div>

          <form
            onSubmit={handleSubmit}
            className="space-y-8"
          >

            {/* ==================================================
                PROFILE IMAGE
            ================================================== */}

            <div className="flex flex-col items-center">

              <div className="w-40 h-40 rounded-full overflow-hidden border-4 border-yellow-400 bg-zinc-800 shadow-xl">

                {imagePreview ? (
                  <img
                    src={imagePreview}
                    alt="Profile"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <FaCamera className="text-5xl text-yellow-400" />
                  </div>
                )}

              </div>

              <label className="mt-5 bg-yellow-400 text-black px-6 py-3 rounded-xl cursor-pointer font-semibold hover:bg-yellow-300 transition">

                <span className="flex items-center gap-2">
                  <FaCamera />
                  Upload Photo
                </span>

                <input
                  type="file"
                  hidden
                  accept="image/*"
                  onChange={handleImage}
                />

              </label>

              <p className="text-gray-500 text-sm mt-2">
                JPG, PNG or WEBP • Maximum 5 MB
              </p>

            </div>

            {/* ==================================================
                BASIC DETAILS
            ================================================== */}

            <div className="grid md:grid-cols-2 gap-6">

              <Input
                icon={<FaUser />}
                label="Full Name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Your name"
              />

              <Input
                icon={<FaBriefcase />}
                label="Specialty"
                name="specialty"
                value={formData.specialty}
                onChange={handleChange}
                placeholder="Food Photographer"
              />

              <Input
                icon={<FaBriefcase />}
                label="Experience"
                name="experience"
                value={formData.experience}
                onChange={handleChange}
                placeholder="3 Years"
              />

              <Input
                icon={<FaMapMarkerAlt />}
                label="Location"
                name="location"
                value={formData.location}
                onChange={handleChange}
                placeholder="Hyderabad"
              />

              <Input
                icon={<FaPhone />}
                label="Phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="Your phone number"
              />

              <Input
                icon={<FaInstagram />}
                label="Instagram"
                name="instagram"
                value={formData.instagram}
                onChange={handleChange}
                placeholder="@yourusername"
              />

            </div>

            {/* ==================================================
                BIO
            ================================================== */}

            <div>

              <label className="text-gray-400 font-medium">
                Bio
              </label>

              <textarea
                rows="5"
                name="bio"
                value={formData.bio}
                onChange={handleChange}
                placeholder="Tell customers about yourself..."
                maxLength={500}
                className="w-full mt-2 bg-black border border-zinc-700 rounded-xl p-4 text-white outline-none focus:border-yellow-400 transition resize-none"
              />

              <p className="text-gray-500 text-xs mt-2 text-right">
                {formData.bio.length}/500
              </p>

            </div>

            {/* ==================================================
                AVAILABILITY
            ================================================== */}

            <label className="flex items-center gap-3 cursor-pointer">

              <input
                type="checkbox"
                name="isAvailable"
                checked={formData.isAvailable}
                onChange={handleChange}
                className="w-5 h-5 accent-yellow-400"
              />

              <span>
                Available for Booking
              </span>

            </label>

            {/* ==================================================
                SAVE BUTTON
            ================================================== */}

            <div className="flex flex-col sm:flex-row gap-4">

              <button
                type="submit"
                disabled={loading}
                className="bg-yellow-400 text-black px-8 py-4 rounded-xl font-bold flex items-center justify-center gap-3 hover:bg-yellow-300 transition disabled:opacity-50 disabled:cursor-not-allowed"
              >

                <FaSave />

                {loading
                  ? "Saving..."
                  : "Save Profile"}

              </button>

              <button
                type="button"
                onClick={handleBack}
                className="border border-zinc-700 text-gray-300 px-8 py-4 rounded-xl font-semibold flex items-center justify-center gap-3 hover:border-yellow-400 hover:text-yellow-400 transition"
              >
                <FaArrowLeft />
                Back to Dashboard
              </button>

            </div>

          </form>

        </div>

      </div>

    </section>
  );
}

// ======================================================
// REUSABLE INPUT
// ======================================================

function Input({
  icon,
  label,
  ...props
}) {
  return (
    <div>

      <label className="text-gray-400 font-medium">
        {label}
      </label>

      <div className="relative mt-2">

        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-yellow-400">
          {icon}
        </span>

        <input
          {...props}
          className="w-full bg-black border border-zinc-700 rounded-xl py-4 pl-12 pr-4 text-white outline-none focus:border-yellow-400 transition"
        />

      </div>

    </div>
  );
}

export default MyProfile;