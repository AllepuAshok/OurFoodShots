import { Routes, Route } from "react-router-dom";

import Home from "../pages/Home";
import Services from "../pages/Services";
import Creators from "../pages/Creators";
import CreatorProfile from "../pages/CreatorProfile";
import Pricing from "../pages/Pricing";
import Contact from "../pages/Contact";
import About from "../pages/About";
import Login from "../pages/Login";
import Signup from "../pages/Signup";
import NotFound from "../pages/NotFound";

import Booking from "../pages/Booking";
import MyBookings from "../pages/MyBookings";

import AdminDashboard from "../pages/AdminDashboard/AdminDashboard";

import CreatorDashboard from "../pages/CreatorDashboard/CreatorDashboard";
import MyProfile from "../pages/CreatorDashboard/MyProfile";

import ProtectedRoute from "./ProtectedRoute";

function AppRoutes() {
  return (
    <Routes>

      {/* PUBLIC */}

      <Route path="/" element={<Home />} />

      <Route
        path="/services"
        element={<Services />}
      />

      <Route
        path="/creators"
        element={<Creators />}
      />

      <Route
        path="/creators/:id"
        element={<CreatorProfile />}
      />

      <Route
        path="/pricing"
        element={<Pricing />}
      />

      <Route
        path="/about"
        element={<About />}
      />

      <Route
        path="/contact"
        element={<Contact />}
      />

      <Route
        path="/login"
        element={<Login />}
      />

      <Route
        path="/signup"
        element={<Signup />}
      />

      {/* CUSTOMER */}

      <Route
        path="/booking"
        element={
          <ProtectedRoute allowedRoles={["customer"]}>
            <Booking />
          </ProtectedRoute>
        }
      />

      <Route
        path="/my-bookings"
        element={
          <ProtectedRoute allowedRoles={["customer"]}>
            <MyBookings />
          </ProtectedRoute>
        }
      />

      {/* CREATOR */}

      <Route
        path="/creator"
        element={
          <ProtectedRoute allowedRoles={["creator"]}>
            <CreatorDashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/creator/profile"
        element={
          <ProtectedRoute allowedRoles={["creator"]}>
            <MyProfile />
          </ProtectedRoute>
        }
      />

      {/* ADMIN */}

      <Route
        path="/admin"
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <AdminDashboard />
          </ProtectedRoute>
        }
      />

      {/* 404 */}

      <Route
        path="*"
        element={<NotFound />}
      />

    </Routes>
  );
}

export default AppRoutes;