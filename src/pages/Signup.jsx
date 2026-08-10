import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FaUser,
  FaEnvelope,
  FaLock,
  FaEye,
  FaEyeSlash,
} from "react-icons/fa";

function Signup() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [accountType, setAccountType] = useState("customer");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);

  // Handle input changes
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Handle signup
  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);

    try {
      const response = await fetch(
        "http://localhost:5000/api/auth/register",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify({
            name: formData.name,
            email: formData.email,
            password: formData.password,
            accountType: accountType,
          }),
        }
      );

      const data = await response.json();

      if (response.ok) {
        alert("Account created successfully!");

        console.log("Signup response:", data);

        // Clear form
        setFormData({
          name: "",
          email: "",
          password: "",
        });

        // Redirect to login
        navigate("/login");
      } else {
        alert(data.message || "Signup failed");
      }
    } catch (error) {
      console.error("Signup Error:", error);

      alert(
        "Cannot connect to server. Make sure backend is running on port 5000."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="min-h-screen bg-black text-white flex items-center justify-center px-6 pt-28 pb-12">
      <div className="w-full max-w-lg bg-zinc-900 border border-zinc-800 rounded-3xl p-8 md:p-10">

        {/* Heading */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold">
            Create{" "}
            <span className="text-yellow-400">
              Account
            </span>
          </h1>

          <p className="text-gray-400 mt-3">
            Join OurFoodShots today
          </p>
        </div>

        {/* Signup Form */}
        <form
          onSubmit={handleSubmit}
          className="space-y-5"
        >

          {/* Account Type */}
          <div>
            <label className="block text-gray-400 mb-3">
              I want to join as
            </label>

            <div className="grid grid-cols-2 gap-3">

              {/* Restaurant / Brand */}
              <button
                type="button"
                onClick={() =>
                  setAccountType("customer")
                }
                className={`py-3 rounded-xl border transition ${
                  accountType === "customer"
                    ? "bg-yellow-400 text-black border-yellow-400"
                    : "bg-black text-white border-zinc-700"
                }`}
              >
                Restaurant / Brand
              </button>

              {/* Creator */}
              <button
                type="button"
                onClick={() =>
                  setAccountType("creator")
                }
                className={`py-3 rounded-xl border transition ${
                  accountType === "creator"
                    ? "bg-yellow-400 text-black border-yellow-400"
                    : "bg-black text-white border-zinc-700"
                }`}
              >
                Creator
              </button>

            </div>
          </div>

          {/* Full Name */}
          <div>
            <label className="block text-gray-400 mb-2">
              Full Name
            </label>

            <div className="relative">
              <FaUser className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />

              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder="Enter your full name"
                autoComplete="name"
                className="w-full bg-black border border-zinc-700 rounded-xl py-4 pl-12 pr-4 outline-none focus:border-yellow-400"
              />
            </div>
          </div>

          {/* Email */}
          <div>
            <label className="block text-gray-400 mb-2">
              Email Address
            </label>

            <div className="relative">
              <FaEnvelope className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />

              <input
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

          {/* Password */}
          <div>
            <label className="block text-gray-400 mb-2">
              Password
            </label>

            <div className="relative">
              <FaLock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />

              <input
                type={showPassword ? "text" : "password"}
                name="password"
                value={formData.password}
                onChange={handleChange}
                required
                minLength={6}
                placeholder="Create a password"
                autoComplete="new-password"
                className="w-full bg-black border border-zinc-700 rounded-xl py-4 pl-12 pr-12 outline-none focus:border-yellow-400"
              />

              {/* Show / Hide Password */}
              <button
                type="button"
                onClick={() =>
                  setShowPassword(!showPassword)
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

          {/* Terms */}
          <label className="flex items-start gap-3 text-sm text-gray-400">
            <input
              type="checkbox"
              required
              className="mt-1"
            />

            <span>
              I agree to the Terms & Conditions and
              Privacy Policy.
            </span>
          </label>

          {/* Create Account Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-yellow-400 text-black py-4 rounded-xl font-bold hover:bg-yellow-300 transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading
              ? "Creating Account..."
              : "Create Account"}
          </button>

        </form>

        {/* Login Link */}
        <p className="text-center text-gray-400 mt-7">
          Already have an account?{" "}

          <Link
            to="/login"
            className="text-yellow-400 font-semibold hover:text-yellow-300"
          >
            Login
          </Link>
        </p>

      </div>
    </section>
  );
}

export default Signup;