import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
  FaUserCircle,
  FaSignOutAlt,
  FaCalendarCheck,
  FaUserShield,
  FaCamera,
} from "react-icons/fa";

// ======================================================
// GET LOGGED-IN USER
// ======================================================

const getStoredUser = () => {
  const token = localStorage.getItem("token");
  const savedUser = localStorage.getItem("user");

  if (!token || !savedUser) {
    return null;
  }

  try {
    const parsedUser = JSON.parse(savedUser);

    return {
      ...parsedUser,
      role: String(parsedUser?.role || "").toLowerCase(),
    };
  } catch (error) {
    console.error("Invalid saved user:", error);

    localStorage.removeItem("token");
    localStorage.removeItem("user");

    return null;
  }
};

// ======================================================
// NAVBAR
// ======================================================

function Navbar() {
  const navigate = useNavigate();

  const [user, setUser] = useState(getStoredUser);

  // ====================================================
  // LISTEN FOR AUTH CHANGES
  // ====================================================

  useEffect(() => {
    const handleAuthChange = () => {
      setUser(getStoredUser());
    };

    const handleStorageChange = (event) => {
      if (
        event.key === "user" ||
        event.key === "token" ||
        event.key === null
      ) {
        setUser(getStoredUser());
      }
    };

    window.addEventListener(
      "authChanged",
      handleAuthChange
    );

    window.addEventListener(
      "storage",
      handleStorageChange
    );

    return () => {
      window.removeEventListener(
        "authChanged",
        handleAuthChange
      );

      window.removeEventListener(
        "storage",
        handleStorageChange
      );
    };
  }, []);

  // ====================================================
  // SCROLL TO SECTION
  // ====================================================

  const scrollToSection = (sectionId) => {
    const section = document.getElementById(sectionId);

    if (section) {
      section.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    } else {
      navigate("/");
    }
  };

  // ====================================================
  // HOME
  // ====================================================

  const handleHome = () => {
    if (window.location.pathname !== "/") {
      navigate("/");
      return;
    }

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // ====================================================
  // LOGOUT
  // ====================================================

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    setUser(null);

    window.dispatchEvent(
      new Event("authChanged")
    );

    navigate("/login", {
      replace: true,
    });
  };

  // ====================================================
  // USER ROLE
  // ====================================================

  const role = user?.role;

  return (
    <nav className="sticky top-0 z-50 w-full bg-black/95 backdrop-blur-md border-b border-zinc-800">

      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4 gap-4">

        {/* ==================================================
            LOGO
        ================================================== */}

        <button
          type="button"
          onClick={handleHome}
          className="text-3xl font-bold text-yellow-400 whitespace-nowrap"
        >
          OurFoodShots
        </button>

        {/* ==================================================
            MAIN NAVIGATION
        ================================================== */}

        <div className="hidden md:flex items-center gap-5 text-white">

          {/* HOME */}

          <button
            type="button"
            onClick={handleHome}
            className="hover:text-yellow-400 transition"
          >
            Home
          </button>

          {/* SERVICES */}

          <button
            type="button"
            onClick={() =>
              scrollToSection("services")
            }
            className="hover:text-yellow-400 transition"
          >
            Services
          </button>

          {/* CREATORS */}

          <button
            type="button"
            onClick={() =>
              scrollToSection("creators")
            }
            className="hover:text-yellow-400 transition"
          >
            Creators
          </button>

          {/* PRICING */}

          <button
            type="button"
            onClick={() =>
              scrollToSection("pricing")
            }
            className="hover:text-yellow-400 transition"
          >
            Pricing
          </button>

          {/* ABOUT */}

          <button
            type="button"
            onClick={() =>
              scrollToSection("about")
            }
            className="hover:text-yellow-400 transition"
          >
            About
          </button>

          {/* CONTACT */}

          <button
            type="button"
            onClick={() =>
              scrollToSection("contact")
            }
            className="hover:text-yellow-400 transition"
          >
            Contact
          </button>

          {/* ==================================================
              CUSTOMER
          ================================================== */}

          {role === "customer" && (
            <Link
              to="/my-bookings"
              className="flex items-center gap-2 text-yellow-400 hover:text-yellow-300 transition whitespace-nowrap"
            >
              <FaCalendarCheck />
              My Bookings
            </Link>
          )}

          {/* ==================================================
              CREATOR
          ================================================== */}

          {role === "creator" && (
            <Link
              to="/creator"
              className="flex items-center gap-2 text-yellow-400 hover:text-yellow-300 transition whitespace-nowrap"
            >
              <FaCamera />
              Creator Dashboard
            </Link>
          )}

          {/* ==================================================
              ADMIN
          ================================================== */}

          {role === "admin" && (
            <Link
              to="/admin"
              className="flex items-center gap-2 text-yellow-400 hover:text-yellow-300 transition whitespace-nowrap"
            >
              <FaUserShield />
              Admin Dashboard
            </Link>
          )}

        </div>

        {/* ==================================================
            RIGHT SIDE
        ================================================== */}

        <div className="flex items-center gap-3">

          {/* NOT LOGGED IN */}

          {!user ? (
            <Link
              to="/login"
              className="text-white hover:text-yellow-400 transition"
            >
              Login
            </Link>
          ) : (
            <>
              {/* USER */}

              <div className="flex items-center gap-2 text-white">

                <FaUserCircle className="text-yellow-400 text-xl" />

                <span className="hidden lg:inline max-w-28 truncate">
                  {user.name || "User"}
                </span>

              </div>

              {/* LOGOUT */}

              <button
                type="button"
                onClick={handleLogout}
                className="flex items-center gap-2 text-gray-300 hover:text-yellow-400 transition"
              >
                <FaSignOutAlt />

                <span className="hidden xl:inline">
                  Logout
                </span>
              </button>
            </>
          )}

          {/* BOOK NOW */}

          {(!user || role === "customer") && (
            <Link
              to="/booking"
              className="bg-yellow-400 text-black px-5 py-2 rounded-lg font-semibold hover:bg-yellow-300 transition whitespace-nowrap"
            >
              Book Now
            </Link>
          )}

        </div>

      </div>

    </nav>
  );
}

export default Navbar;