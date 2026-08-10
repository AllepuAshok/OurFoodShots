import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
  FaCamera,
  FaCalendarCheck,
  FaClock,
  FaCheckCircle,
  FaMapMarkerAlt,
  FaUser,
  FaStore,
  FaPhone,
  FaEnvelope,
  FaHistory,
  FaArrowLeft,
} from "react-icons/fa";

// ======================================================
// CREATOR DASHBOARD
// ======================================================

function CreatorDashboard() {
  const navigate = useNavigate();

  const [bookings, setBookings] = useState([]);

  const [stats, setStats] = useState({
    assigned: 0,
    upcoming: 0,
    inProgress: 0,
    completed: 0,
  });

  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState(null);
  const [error, setError] = useState("");

  // ======================================================
  // LOAD CREATOR DASHBOARD
  // ======================================================

  useEffect(() => {
    const fetchCreatorData = async () => {
      const token = localStorage.getItem("token");

      if (!token) {
        setError("Please login again.");
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setError("");

        const [bookingsResponse, statsResponse] =
          await Promise.all([
            fetch(
              "http://localhost:5000/api/bookings/creator/my",
              {
                headers: {
                  Authorization: `Bearer ${token}`,
                },
              }
            ),

            fetch(
              "http://localhost:5000/api/bookings/creator/stats",
              {
                headers: {
                  Authorization: `Bearer ${token}`,
                },
              }
            ),
          ]);

        const bookingsData =
          await bookingsResponse.json();

        const statsData =
          await statsResponse.json();

        if (!bookingsResponse.ok) {
          throw new Error(
            bookingsData.message ||
              "Unable to load creator bookings."
          );
        }

        if (!statsResponse.ok) {
          throw new Error(
            statsData.message ||
              "Unable to load creator statistics."
          );
        }

        setBookings(
          bookingsData.bookings || []
        );

        const backendStats =
          statsData.stats || {};

        setStats({
          assigned:
            backendStats.assigned ??
            backendStats.total ??
            0,

          upcoming:
            backendStats.upcoming ??
            backendStats.confirmed ??
            0,

          inProgress:
            backendStats.inProgress ??
            backendStats["in-progress"] ??
            0,

          completed:
            backendStats.completed ?? 0,
        });
      } catch (error) {
        console.error(
          "Creator Dashboard Error:",
          error
        );

        setError(
          error.message ||
            "Unable to load creator dashboard."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchCreatorData();
  }, []);

  // ======================================================
  // REFRESH DATA
  // ======================================================

  const refreshCreatorData = async () => {
    const token = localStorage.getItem("token");

    if (!token) {
      setError("Please login again.");
      return;
    }

    try {
      const [bookingsResponse, statsResponse] =
        await Promise.all([
          fetch(
            "http://localhost:5000/api/bookings/creator/my",
            {
              headers: {
                Authorization: `Bearer ${token}`,
              },
            }
          ),

          fetch(
            "http://localhost:5000/api/bookings/creator/stats",
            {
              headers: {
                Authorization: `Bearer ${token}`,
              },
            }
          ),
        ]);

      const bookingsData =
        await bookingsResponse.json();

      const statsData =
        await statsResponse.json();

      if (!bookingsResponse.ok) {
        throw new Error(
          bookingsData.message ||
            "Unable to refresh bookings."
        );
      }

      if (!statsResponse.ok) {
        throw new Error(
          statsData.message ||
            "Unable to refresh statistics."
        );
      }

      setBookings(
        bookingsData.bookings || []
      );

      const backendStats =
        statsData.stats || {};

      setStats({
        assigned:
          backendStats.assigned ??
          backendStats.total ??
          0,

        upcoming:
          backendStats.upcoming ??
          backendStats.confirmed ??
          0,

        inProgress:
          backendStats.inProgress ??
          backendStats["in-progress"] ??
          0,

        completed:
          backendStats.completed ?? 0,
      });
    } catch (error) {
      console.error(
        "Refresh Creator Data Error:",
        error
      );

      setError(
        error.message ||
          "Unable to refresh dashboard."
      );
    }
  };

  // ======================================================
  // UPDATE SHOOT STATUS
  // ======================================================

  const updateStatus = async (
    bookingId,
    status
  ) => {
    const token = localStorage.getItem("token");

    if (!token) {
      setError("Please login again.");
      return;
    }

    try {
      setUpdatingId(bookingId);
      setError("");

      const response = await fetch(
        `http://localhost:5000/api/bookings/creator/${bookingId}/status`,
        {
          method: "PATCH",

          headers: {
            "Content-Type":
              "application/json",

            Authorization:
              `Bearer ${token}`,
          },

          body: JSON.stringify({
            status,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message ||
            "Unable to update shoot status."
        );
      }

      await refreshCreatorData();
    } catch (error) {
      console.error(
        "Update Shoot Status Error:",
        error
      );

      setError(
        error.message ||
          "Unable to update shoot status."
      );
    } finally {
      setUpdatingId(null);
    }
  };

  // ======================================================
  // ACTIVE SHOOTS
  // ======================================================

  const activeBookings = bookings.filter(
    (booking) =>
      [
        "pending",
        "confirmed",
        "in-progress",
      ].includes(booking.status)
  );

  // ======================================================
  // SHOOT HISTORY
  // ======================================================

  const historyBookings = bookings.filter(
    (booking) =>
      [
        "completed",
        "cancelled",
      ].includes(booking.status)
  );

  // ======================================================
  // UI
  // ======================================================

  return (
    <section className="min-h-screen bg-black text-white pt-28 pb-20 px-6">

      <div className="max-w-7xl mx-auto">

        {/* ==================================================
            BACK TO HOME
        ================================================== */}

        <button
          type="button"
          onClick={() => navigate("/")}
          className="mb-8 inline-flex items-center gap-2 bg-yellow-400 text-black px-6 py-3 rounded-xl font-bold shadow-lg hover:bg-yellow-300 hover:scale-105 transition-all duration-300"
        >
          <FaArrowLeft />
          Back to Home
        </button>

        {/* ==================================================
            HEADER
        ================================================== */}

        <div>

          <p className="text-yellow-400 font-semibold">
            OURFOODSHOTS CREATOR
          </p>

          <h1 className="text-4xl md:text-5xl font-bold mt-2">
            Creator{" "}
            <span className="text-yellow-400">
              Dashboard
            </span>
          </h1>

          {/* MY PROFILE */}

          <div className="mt-6">

            <Link
              to="/creator/profile"
              className="inline-flex items-center gap-2 bg-yellow-400 text-black px-6 py-3 rounded-xl font-bold hover:bg-yellow-300 transition"
            >
              <FaUser />
              My Profile
            </Link>

          </div>

        </div>

        {/* ==================================================
            STATISTICS
        ================================================== */}

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-10">

          <StatCard
            icon={<FaCamera />}
            title="Assigned Shoots"
            value={stats.assigned}
          />

          <StatCard
            icon={<FaCalendarCheck />}
            title="Upcoming"
            value={stats.upcoming}
          />

          <StatCard
            icon={<FaClock />}
            title="In Progress"
            value={stats.inProgress}
          />

          <StatCard
            icon={<FaCheckCircle />}
            title="Completed"
            value={stats.completed}
          />

        </div>

        {/* ==================================================
            ERROR
        ================================================== */}

        {error && (
          <div className="mt-8 bg-red-500/10 border border-red-500/40 text-red-400 rounded-xl p-4">
            {error}
          </div>
        )}

        {/* ==================================================
            LOADING
        ================================================== */}

        {loading && (
          <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-12 mt-10 text-center">

            <FaCamera className="text-yellow-400 text-4xl mx-auto animate-pulse" />

            <p className="text-gray-400 mt-4">
              Loading your shoots...
            </p>

          </div>
        )}

        {/* ==================================================
            ACTIVE SHOOTS
        ================================================== */}

        {!loading && (
          <div className="mt-12">

            <div className="flex items-center gap-3">

              <FaCamera className="text-yellow-400 text-xl" />

              <h2 className="text-2xl font-bold">
                Active Shoots
              </h2>

              <span className="bg-yellow-400 text-black text-xs font-bold px-3 py-1 rounded-full">
                {activeBookings.length}
              </span>

            </div>

            {activeBookings.length === 0 ? (

              <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-10 mt-6 text-center">

                <FaCamera className="text-yellow-400 text-5xl mx-auto" />

                <h3 className="text-xl font-bold mt-5">
                  No active shoots
                </h3>

                <p className="text-gray-400 mt-2">
                  New shoots assigned to you will appear
                  here.
                </p>

              </div>

            ) : (

              <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6 mt-6">

                {activeBookings.map(
                  (booking) => (
                    <ShootCard
                      key={booking._id}
                      booking={booking}
                      updateStatus={updateStatus}
                      updating={
                        updatingId ===
                        booking._id
                      }
                    />
                  )
                )}

              </div>
            )}

          </div>
        )}

        {/* ==================================================
            SHOOT HISTORY
        ================================================== */}

        {!loading &&
          historyBookings.length > 0 && (
            <div className="mt-16">

              <div className="flex items-center gap-3">

                <FaHistory className="text-yellow-400 text-xl" />

                <h2 className="text-2xl font-bold">
                  Shoot History
                </h2>

                <span className="bg-zinc-800 text-gray-300 text-xs font-bold px-3 py-1 rounded-full">
                  {historyBookings.length}
                </span>

              </div>

              <p className="text-gray-500 mt-2">
                Completed and cancelled shoots.
              </p>

              <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6 mt-6">

                {historyBookings.map(
                  (booking) => (
                    <ShootCard
                      key={booking._id}
                      booking={booking}
                      updateStatus={updateStatus}
                      updating={
                        updatingId ===
                        booking._id
                      }
                    />
                  )
                )}

              </div>

            </div>
          )}

      </div>

    </section>
  );
}

// ======================================================
// SHOOT CARD
// ======================================================

function ShootCard({
  booking,
  updateStatus,
  updating,
}) {
  const status =
    booking.status || "pending";

  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6">

      <div className="flex items-start justify-between gap-4">

        <div>

          <p className="text-yellow-400 font-semibold">
            {booking.service?.title ||
              "Food Shoot"}
          </p>

          <h3 className="text-xl font-bold mt-1">
            {booking.customer?.restaurant ||
              "Restaurant"}
          </h3>

        </div>

        <StatusBadge status={status} />

      </div>

      {/* CUSTOMER DETAILS */}

      <div className="mt-6 space-y-3 text-sm">

        <InfoRow
          icon={<FaUser />}
          value={
            booking.customer?.name ||
            "Customer"
          }
        />

        <InfoRow
          icon={<FaStore />}
          value={
            booking.customer?.restaurant ||
            "Restaurant"
          }
        />

        <InfoRow
          icon={<FaEnvelope />}
          value={
            booking.customer?.email ||
            "-"
          }
        />

        <InfoRow
          icon={<FaPhone />}
          value={
            booking.customer?.phone ||
            "-"
          }
        />

        <InfoRow
          icon={<FaCalendarCheck />}
          value={`${booking.date || "-"} • ${
            booking.time || "-"
          }`}
        />

        <InfoRow
          icon={<FaMapMarkerAlt />}
          value={
            booking.location || "-"
          }
        />

      </div>

      {/* REQUIREMENTS */}

      {booking.customer?.requirements && (
        <div className="mt-5 bg-black border border-zinc-800 rounded-xl p-4">

          <p className="text-xs uppercase text-gray-500">
            Requirements
          </p>

          <p className="text-gray-300 text-sm mt-2">
            {
              booking.customer
                .requirements
            }
          </p>

        </div>
      )}

      {/* PRICE */}

      <div className="flex justify-between border-t border-zinc-800 mt-6 pt-5">

        <span className="text-gray-400">
          Shoot Total
        </span>

        <span className="text-yellow-400 font-bold text-lg">
          ₹{booking.service?.price ?? 0}
        </span>

      </div>

      {/* ACTIONS */}

      <div className="mt-6">

        {status === "pending" && (
          <div className="text-center text-yellow-400 border border-yellow-500/30 bg-yellow-500/10 rounded-xl py-3">

            <FaClock className="inline mr-2" />

            Waiting for Admin Confirmation

          </div>
        )}

        {status === "confirmed" && (
          <button
            type="button"
            disabled={updating}
            onClick={() =>
              updateStatus(
                booking._id,
                "in-progress"
              )
            }
            className="w-full bg-yellow-400 text-black py-3 rounded-xl font-bold hover:bg-yellow-300 transition disabled:opacity-50"
          >
            {updating
              ? "Starting Shoot..."
              : "Start Shoot"}
          </button>
        )}

        {status === "in-progress" && (
          <button
            type="button"
            disabled={updating}
            onClick={() =>
              updateStatus(
                booking._id,
                "completed"
              )
            }
            className="w-full bg-green-600 text-white py-3 rounded-xl font-bold hover:bg-green-500 transition disabled:opacity-50"
          >
            {updating
              ? "Completing..."
              : "Mark as Completed"}
          </button>
        )}

        {status === "completed" && (
          <div className="flex items-center justify-center gap-2 text-green-400 border border-green-500/30 bg-green-500/10 rounded-xl py-3">

            <FaCheckCircle />

            Shoot Completed

          </div>
        )}

        {status === "cancelled" && (
          <div className="text-center text-red-400 border border-red-500/30 bg-red-500/10 rounded-xl py-3">
            Booking Cancelled
          </div>
        )}

      </div>

    </div>
  );
}

// ======================================================
// INFO ROW
// ======================================================

function InfoRow({
  icon,
  value,
}) {
  return (
    <div className="flex items-start gap-3 text-gray-300">

      <span className="text-yellow-400 mt-1">
        {icon}
      </span>

      <span className="break-all">
        {value}
      </span>

    </div>
  );
}

// ======================================================
// STATUS BADGE
// ======================================================

function StatusBadge({ status }) {
  const styles = {
    pending:
      "text-yellow-400 border-yellow-500/40 bg-yellow-500/10",

    confirmed:
      "text-green-400 border-green-500/40 bg-green-500/10",

    "in-progress":
      "text-blue-400 border-blue-500/40 bg-blue-500/10",

    completed:
      "text-green-400 border-green-500/40 bg-green-500/10",

    cancelled:
      "text-red-400 border-red-500/40 bg-red-500/10",
  };

  const labels = {
    pending: "Pending",
    confirmed: "Confirmed",
    "in-progress": "In Progress",
    completed: "Completed",
    cancelled: "Cancelled",
  };

  return (
    <span
      className={`text-xs px-3 py-1 rounded-full border whitespace-nowrap ${
        styles[status] ||
        "text-gray-400 border-gray-600"
      }`}
    >
      {labels[status] || status}
    </span>
  );
}

// ======================================================
// STAT CARD
// ======================================================

function StatCard({
  icon,
  title,
  value,
}) {
  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5">

      <div className="text-yellow-400 text-xl">
        {icon}
      </div>

      <p className="text-gray-400 text-sm mt-4">
        {title}
      </p>

      <p className="text-3xl font-bold mt-1">
        {value}
      </p>

    </div>
  );
}

export default CreatorDashboard;