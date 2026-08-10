import { useState } from "react";
import {
  Link,
  useNavigate,
  useLocation,
} from "react-router-dom";

import {
  FaEnvelope,
  FaLock,
  FaEye,
  FaEyeSlash,
  FaCheckCircle,
  FaExclamationCircle,
} from "react-icons/fa";

function Login() {
  const navigate = useNavigate();
  const location = useLocation();

  // Page user originally tried to visit
  const redirectPath =
    location.state?.from || "/";

  const [showPassword, setShowPassword] =
    useState(false);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [loading, setLoading] =
    useState(false);

  const [notification, setNotification] =
    useState({
      show: false,
      type: "",
      message: "",
    });

  // ======================================================
  // NOTIFICATION
  // ======================================================

  const showNotification = (
    type,
    message
  ) => {
    setNotification({
      show: true,
      type,
      message,
    });

    setTimeout(() => {
      setNotification({
        show: false,
        type: "",
        message: "",
      });
    }, 3000);
  };

  // ======================================================
  // INPUT CHANGE
  // ======================================================

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  // ======================================================
  // LOGIN
  // ======================================================

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (loading) {
      return;
    }

    const email = formData.email
      .trim()
      .toLowerCase();

    const password = formData.password;

    if (!email || !password) {
      showNotification(
        "error",
        "Please enter your email and password."
      );

      return;
    }

    setLoading(true);

    try {
      const response = await fetch(
        "http://localhost:5000/api/auth/login",
        {
          method: "POST",

          headers: {
            "Content-Type":
              "application/json",
          },

          body: JSON.stringify({
            email,
            password,
          }),
        }
      );

      // ==================================================
      // READ SERVER RESPONSE
      // ==================================================

      let data;

      try {
        data = await response.json();
      } catch {
        throw new Error(
          "Invalid response from server."
        );
      }

      // ==================================================
      // LOGIN FAILED
      // ==================================================

      if (!response.ok) {
        showNotification(
          "error",
          data?.message ||
            "Invalid email or password."
        );

        return;
      }

      // ==================================================
      // VALIDATE LOGIN RESPONSE
      // ==================================================

      if (!data?.token || !data?.user) {
        showNotification(
          "error",
          "Invalid login response from server."
        );

        return;
      }

      // ==================================================
      // SAVE LOGIN DATA
      // ==================================================

      localStorage.setItem(
        "token",
        data.token
      );

      localStorage.setItem(
        "user",
        JSON.stringify(data.user)
      );

      // IMPORTANT:
      // Tell Navbar that login state changed
      window.dispatchEvent(
        new Event("authChanged")
      );

      // ==================================================
      // SUCCESS MESSAGE
      // ==================================================

      showNotification(
        "success",
        `Welcome back${
          data.user?.name
            ? `, ${data.user.name}`
            : ""
        }!`
      );

      // ==================================================
      // ROLE BASED REDIRECT
      // ==================================================

      const role = String(
        data.user?.role || ""
      ).toLowerCase();

      let destination = "/";

      if (role === "admin") {
        destination = "/admin";
      } else if (role === "creator") {
        destination = "/creator";
      } else if (role === "customer") {
        destination = redirectPath;
      }

      // ==================================================
      // REDIRECT
      // ==================================================

      setTimeout(() => {
        navigate(destination, {
          replace: true,
        });
      }, 1000);

    } catch (error) {
      console.error(
        "Login Error:",
        error
      );

      showNotification(
        "error",
        error.message ===
          "Invalid response from server."
          ? error.message
          : "Cannot connect to server. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="relative min-h-screen bg-black text-white flex items-center justify-center px-6 pt-24 pb-12">

      {/* ==================================================
          NOTIFICATION
      ================================================== */}

      {notification.show && (
        <div
          className={`fixed top-24 left-1/2 -translate-x-1/2 z-50
          flex items-center gap-3
          px-6 py-4
          rounded-xl
          shadow-2xl
          border
          ${
            notification.type ===
            "success"
              ? "bg-zinc-900 border-yellow-400 text-white"
              : "bg-zinc-900 border-red-500 text-white"
          }`}
        >
          {notification.type ===
          "success" ? (
            <FaCheckCircle className="text-yellow-400 text-xl" />
          ) : (
            <FaExclamationCircle className="text-red-500 text-xl" />
          )}

          <div>
            <p className="font-semibold">
              {notification.type ===
              "success"
                ? "Login Successful"
                : "Login Failed"}
            </p>

            <p className="text-sm text-gray-400">
              {notification.message}
            </p>
          </div>
        </div>
      )}

      {/* ==================================================
          LOGIN CARD
      ================================================== */}

      <div className="w-full max-w-md bg-zinc-900 border border-zinc-800 rounded-3xl p-8 md:p-10">

        {/* Heading */}

        <div className="text-center mb-8">

          <h1 className="text-4xl font-bold">
            Welcome{" "}
            <span className="text-yellow-400">
              Back
            </span>
          </h1>

          <p className="text-gray-400 mt-3">
            Login to your OurFoodShots
            account
          </p>

        </div>

        {/* ==================================================
            BOOKING LOGIN MESSAGE
        ================================================== */}

        {redirectPath ===
          "/booking" && (
          <div className="mb-5 bg-yellow-400/10 border border-yellow-400/30 rounded-xl p-3 text-sm text-yellow-400 text-center">
            Please login to continue your
            booking.
          </div>
        )}

        {/* ==================================================
            FORM
        ================================================== */}

        <form
          onSubmit={handleSubmit}
          className="space-y-5"
        >

          {/* EMAIL */}

          <div>

            <label
              htmlFor="email"
              className="block text-gray-400 mb-2"
            >
              Email Address
            </label>

            <div className="relative">

              <FaEnvelope className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />

              <input
                id="email"
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="Enter your email"
                autoComplete="email"
                className="w-full bg-black border border-zinc-700 rounded-xl py-4 pl-12 pr-4 outline-none focus:border-yellow-400"
              />

            </div>

          </div>

          {/* PASSWORD */}

          <div>

            <label
              htmlFor="password"
              className="block text-gray-400 mb-2"
            >
              Password
            </label>

            <div className="relative">

              <FaLock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />

              <input
                id="password"
                type={
                  showPassword
                    ? "text"
                    : "password"
                }
                name="password"
                value={
                  formData.password
                }
                onChange={handleChange}
                required
                placeholder="Enter your password"
                autoComplete="current-password"
                className="w-full bg-black border border-zinc-700 rounded-xl py-4 pl-12 pr-12 outline-none focus:border-yellow-400"
              />

              <button
                type="button"
                onClick={() =>
                  setShowPassword(
                    (previous) =>
                      !previous
                  )
                }
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-yellow-400"
                aria-label={
                  showPassword
                    ? "Hide password"
                    : "Show password"
                }
              >
                {showPassword ? (
                  <FaEyeSlash />
                ) : (
                  <FaEye />
                )}
              </button>

            </div>

          </div>

          {/* REMEMBER + FORGOT */}

          <div className="flex justify-between items-center text-sm">

            <label className="flex items-center gap-2 text-gray-400">

              <input
                type="checkbox"
                className="accent-yellow-400"
              />

              Remember me

            </label>

            <button
              type="button"
              className="text-yellow-400 hover:text-yellow-300"
            >
              Forgot Password?
            </button>

          </div>

          {/* LOGIN BUTTON */}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-yellow-400 text-black py-4 rounded-xl font-bold hover:bg-yellow-300 transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading
              ? "Logging in..."
              : "Login"}
          </button>

        </form>

        {/* ==================================================
            SIGNUP
        ================================================== */}

        <p className="text-center text-gray-400 mt-7">

          Don't have an account?{" "}

          <Link
            to="/signup"
            className="text-yellow-400 font-semibold hover:text-yellow-300"
          >
            Create Account
          </Link>

        </p>

      </div>

    </section>
  );
}

export default Login;