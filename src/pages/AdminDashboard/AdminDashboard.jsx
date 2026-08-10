import { useCallback, useEffect, useState } from "react";

import {
  FaCalendarCheck,
  FaClock,
  FaCheckCircle,
  FaTimesCircle,
  FaClipboardCheck,
  FaUsers,
  FaMapMarkerAlt,
  FaStore,
  FaPhone,
  FaEnvelope,
  FaUserPlus,
  FaTrash,
  FaCamera,
  FaUser,
} from "react-icons/fa";

function AdminDashboard() {
  // ======================================================
  // STATE
  // ======================================================

  const [bookings, setBookings] = useState([]);
  const [creators, setCreators] = useState([]);

  const [stats, setStats] = useState({
    total: 0,
    pending: 0,
    confirmed: 0,
    inProgress: 0,
    cancelled: 0,
    completed: 0,
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const [updatingId, setUpdatingId] = useState(null);
  const [assigningId, setAssigningId] = useState(null);
  const [deletingCreatorId, setDeletingCreatorId] =
    useState(null);

  const [showCreatorForm, setShowCreatorForm] =
    useState(false);

  const [creatingCreator, setCreatingCreator] =
    useState(false);

  const [creatorForm, setCreatorForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  // ======================================================
  // AUTH HEADERS
  // ======================================================

  const getHeaders = useCallback(() => {
    const token = localStorage.getItem("token");

    return {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    };
  }, []);

  // ======================================================
  // LOAD DASHBOARD
  // ======================================================

  const loadDashboard = useCallback(async () => {
    const token = localStorage.getItem("token");

    if (!token) {
      setError("Please login as an admin.");
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      setError("");

      const headers = {
        Authorization: `Bearer ${token}`,
      };

      const [
        bookingsResponse,
        statsResponse,
        creatorsResponse,
      ] = await Promise.all([
        fetch(
          "http://localhost:5000/api/bookings/admin/all",
          {
            method: "GET",
            headers,
          }
        ),

        fetch(
          "http://localhost:5000/api/bookings/admin/stats",
          {
            method: "GET",
            headers,
          }
        ),

        fetch(
          "http://localhost:5000/api/users/creators",
          {
            method: "GET",
            headers,
          }
        ),
      ]);

      const bookingsData =
        await bookingsResponse.json();

      const statsData =
        await statsResponse.json();

      const creatorsData =
        await creatorsResponse.json();

      if (!bookingsResponse.ok) {
        throw new Error(
          bookingsData.message ||
            "Unable to load bookings."
        );
      }

      if (!statsResponse.ok) {
        throw new Error(
          statsData.message ||
            "Unable to load statistics."
        );
      }

      if (!creatorsResponse.ok) {
        throw new Error(
          creatorsData.message ||
            "Unable to load creators."
        );
      }

      setBookings(
        Array.isArray(bookingsData.bookings)
          ? bookingsData.bookings
          : []
      );

      setCreators(
        Array.isArray(creatorsData.creators)
          ? creatorsData.creators
          : []
      );

      const serverStats = statsData.stats || {};

      setStats({
        total: serverStats.total || 0,
        pending: serverStats.pending || 0,
        confirmed: serverStats.confirmed || 0,

        inProgress:
          serverStats.inProgress ||
          serverStats["in-progress"] ||
          0,

        cancelled: serverStats.cancelled || 0,
        completed: serverStats.completed || 0,
      });
    } catch (err) {
      console.error(
        "Admin Dashboard Error:",
        err
      );

      setError(
        err.message ||
          "Unable to load admin dashboard."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  // ======================================================
  // INITIAL LOAD
  // ======================================================

  useEffect(() => {
  let cancelled = false;

  const initializeDashboard = async () => {
    if (!cancelled) {
      await loadDashboard();
    }
  };

  const timer = setTimeout(() => {
    initializeDashboard();
  }, 0);

  return () => {
    cancelled = true;
    clearTimeout(timer);
  };
}, [loadDashboard]);

  // ======================================================
  // TEMP MESSAGE
  // ======================================================

  const showSuccess = (text) => {
    setMessage(text);

    setTimeout(() => {
      setMessage("");
    }, 3000);
  };

  // ======================================================
  // UPDATE BOOKING STATUS
  // ======================================================

  const updateStatus = async (
    bookingId,
    status
  ) => {
    try {
      setUpdatingId(bookingId);
      setError("");
      setMessage("");

      const response = await fetch(
        `http://localhost:5000/api/bookings/admin/${bookingId}/status`,
        {
          method: "PATCH",

          headers: getHeaders(),

          body: JSON.stringify({
            status,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message ||
            "Unable to update booking."
        );
      }

      showSuccess(
        `Booking changed to ${status}.`
      );

      await loadDashboard();
    } catch (err) {
      console.error(
        "Update Status Error:",
        err
      );

      setError(
        err.message ||
          "Unable to update booking."
      );
    } finally {
      setUpdatingId(null);
    }
  };

  // ======================================================
  // ASSIGN CREATOR
  // ======================================================

  const assignCreator = async (
    bookingId,
    creatorId
  ) => {
    if (!creatorId) {
      return;
    }

    try {
      setAssigningId(bookingId);
      setError("");
      setMessage("");

      const response = await fetch(
        `http://localhost:5000/api/bookings/admin/${bookingId}/assign-creator`,
        {
          method: "PATCH",

          headers: getHeaders(),

          body: JSON.stringify({
            creatorId,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message ||
            "Unable to assign creator."
        );
      }

      showSuccess(
        "Creator assigned successfully."
      );

      await loadDashboard();
    } catch (err) {
      console.error(
        "Assign Creator Error:",
        err
      );

      setError(
        err.message ||
          "Unable to assign creator."
      );
    } finally {
      setAssigningId(null);
    }
  };

  // ======================================================
  // CREATOR FORM CHANGE
  // ======================================================

  const handleCreatorChange = (event) => {
    const { name, value } = event.target;

    setCreatorForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  // ======================================================
  // CREATE CREATOR
  // ======================================================

  const createCreator = async (event) => {
    event.preventDefault();

    try {
      setCreatingCreator(true);
      setError("");
      setMessage("");

      const response = await fetch(
        "http://localhost:5000/api/users/creators",
        {
          method: "POST",

          headers: getHeaders(),

          body: JSON.stringify({
            name: creatorForm.name.trim(),
            email: creatorForm.email
              .trim()
              .toLowerCase(),
            password: creatorForm.password,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message ||
            "Unable to create creator."
        );
      }

      setCreatorForm({
        name: "",
        email: "",
        password: "",
      });

      setShowCreatorForm(false);

      showSuccess(
        "Creator account created successfully."
      );

      await loadDashboard();
    } catch (err) {
      console.error(
        "Create Creator Error:",
        err
      );

      setError(
        err.message ||
          "Unable to create creator."
      );
    } finally {
      setCreatingCreator(false);
    }
  };

  // ======================================================
  // DELETE CREATOR
  // ======================================================

  const deleteCreator = async (
    creatorId
  ) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this creator account?"
    );

    if (!confirmed) {
      return;
    }

    try {
      setDeletingCreatorId(creatorId);
      setError("");
      setMessage("");

      const response = await fetch(
        `http://localhost:5000/api/users/creators/${creatorId}`,
        {
          method: "DELETE",
          headers: getHeaders(),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message ||
            "Unable to delete creator."
        );
      }

      showSuccess(
        "Creator deleted successfully."
      );

      await loadDashboard();
    } catch (err) {
      console.error(
        "Delete Creator Error:",
        err
      );

      setError(
        err.message ||
          "Unable to delete creator."
      );
    } finally {
      setDeletingCreatorId(null);
    }
  };

  // ======================================================
  // STATUS STYLE
  // ======================================================

  const statusStyle = (status) => {
    switch (status) {
      case "confirmed":
        return "text-green-400 bg-green-500/10 border-green-500/30";

      case "in-progress":
        return "text-blue-400 bg-blue-500/10 border-blue-500/30";

      case "completed":
        return "text-green-400 bg-green-500/10 border-green-500/30";

      case "cancelled":
        return "text-red-400 bg-red-500/10 border-red-500/30";

      default:
        return "text-yellow-400 bg-yellow-500/10 border-yellow-500/30";
    }
  };

  // ======================================================
  // LOADING
  // ======================================================

  if (loading) {
    return (
      <section className="min-h-screen bg-black text-white pt-32">

        <div className="text-center">

          <div className="w-10 h-10 border-4 border-zinc-700 border-t-yellow-400 rounded-full animate-spin mx-auto" />

          <p className="text-yellow-400 mt-5">
            Loading Admin Dashboard...
          </p>

        </div>

      </section>
    );
  }

  return (
    <section className="min-h-screen bg-black text-white pt-28 pb-20 px-6">

      <div className="max-w-7xl mx-auto">

        {/* ==================================================
            HEADER
        ================================================== */}

        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-5">

          <div>

            <p className="text-yellow-400 font-semibold">
              OURFOODSHOTS ADMIN
            </p>

            <h1 className="text-4xl md:text-5xl font-bold mt-2">
              Admin{" "}
              <span className="text-yellow-400">
                Dashboard
              </span>
            </h1>

            <p className="text-gray-400 mt-3">
              Manage bookings, creators and
              shoot assignments.
            </p>

          </div>

          <button
            type="button"
            onClick={() =>
              setShowCreatorForm(
                (previous) => !previous
              )
            }
            className="flex items-center justify-center gap-2 bg-yellow-400 text-black px-5 py-3 rounded-xl font-bold hover:bg-yellow-300 transition"
          >
            <FaUserPlus />

            {showCreatorForm
              ? "Close"
              : "Add Creator"}
          </button>

        </div>

        {/* ==================================================
            ERROR
        ================================================== */}

        {error && (
          <div className="mt-8 border border-red-500 bg-red-500/10 text-red-400 rounded-xl p-4">
            {error}
          </div>
        )}

        {/* ==================================================
            SUCCESS
        ================================================== */}

        {message && (
          <div className="mt-8 border border-green-500/40 bg-green-500/10 text-green-400 rounded-xl p-4">
            {message}
          </div>
        )}

        {/* ==================================================
            CREATE CREATOR
        ================================================== */}

        {showCreatorForm && (
          <div className="mt-8 bg-zinc-900 border border-yellow-400/30 rounded-3xl p-6 md:p-8">

            <div className="flex items-center gap-3">

              <FaUserPlus className="text-yellow-400 text-xl" />

              <div>
                <h2 className="text-xl font-bold">
                  Create Creator Account
                </h2>

                <p className="text-gray-400 text-sm mt-1">
                  Create login credentials for a
                  new creator.
                </p>
              </div>

            </div>

            <form
              onSubmit={createCreator}
              className="grid md:grid-cols-3 gap-4 mt-6"
            >

              <input
                type="text"
                name="name"
                required
                minLength={2}
                value={creatorForm.name}
                onChange={handleCreatorChange}
                placeholder="Creator name"
                className="bg-black border border-zinc-700 rounded-xl px-4 py-3 outline-none focus:border-yellow-400"
              />

              <input
                type="email"
                name="email"
                required
                value={creatorForm.email}
                onChange={handleCreatorChange}
                placeholder="Creator email"
                className="bg-black border border-zinc-700 rounded-xl px-4 py-3 outline-none focus:border-yellow-400"
              />

              <input
                type="password"
                name="password"
                required
                minLength={6}
                value={creatorForm.password}
                onChange={handleCreatorChange}
                placeholder="Temporary password"
                className="bg-black border border-zinc-700 rounded-xl px-4 py-3 outline-none focus:border-yellow-400"
              />

              <button
                type="submit"
                disabled={creatingCreator}
                className="md:col-span-3 bg-yellow-400 text-black py-3 rounded-xl font-bold hover:bg-yellow-300 transition disabled:opacity-50"
              >
                {creatingCreator
                  ? "Creating Creator..."
                  : "Create Creator Account"}
              </button>

            </form>

          </div>
        )}

        {/* ==================================================
            STATISTICS
        ================================================== */}

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mt-10">

          <StatCard
            icon={<FaUsers />}
            title="Total"
            value={stats.total}
          />

          <StatCard
            icon={<FaClock />}
            title="Pending"
            value={stats.pending}
          />

          <StatCard
            icon={<FaCheckCircle />}
            title="Confirmed"
            value={stats.confirmed}
          />

          <StatCard
            icon={<FaCamera />}
            title="In Progress"
            value={stats.inProgress}
          />

          <StatCard
            icon={<FaTimesCircle />}
            title="Cancelled"
            value={stats.cancelled}
          />

          <StatCard
            icon={<FaClipboardCheck />}
            title="Completed"
            value={stats.completed}
          />

        </div>

        {/* ==================================================
            CREATOR MANAGEMENT
        ================================================== */}

        <div className="mt-12">

          <div className="flex items-center justify-between gap-4">

            <div className="flex items-center gap-3">

              <FaCamera className="text-yellow-400 text-2xl" />

              <h2 className="text-2xl font-bold">
                Creators
              </h2>

            </div>

            <span className="text-gray-400 text-sm">
              {creators.length} creator
              {creators.length === 1 ? "" : "s"}
            </span>

          </div>

          {creators.length === 0 ? (
            <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-10 text-center mt-6">

              <FaCamera className="text-yellow-400 text-4xl mx-auto" />

              <p className="text-gray-400 mt-4">
                No creator accounts available.
              </p>

            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 mt-6">

              {creators.map((creator) => (
                <div
                  key={creator._id}
                  className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5"
                >

                  <div className="flex items-start justify-between gap-4">

                    <div className="flex items-center gap-3">

                      <div className="w-11 h-11 bg-yellow-400/10 rounded-full flex items-center justify-center">

                        <FaUser className="text-yellow-400" />

                      </div>

                      <div>

                        <h3 className="font-bold">
                          {creator.name}
                        </h3>

                        <p className="text-gray-400 text-sm break-all mt-1">
                          {creator.email}
                        </p>

                      </div>

                    </div>

                    <button
                      type="button"
                      title="Delete creator"
                      disabled={
                        deletingCreatorId ===
                        creator._id
                      }
                      onClick={() =>
                        deleteCreator(
                          creator._id
                        )
                      }
                      className="text-red-400 hover:text-red-300 disabled:opacity-50"
                    >
                      <FaTrash />
                    </button>

                  </div>

                </div>
              ))}

            </div>
          )}

        </div>

        {/* ==================================================
            BOOKINGS
        ================================================== */}

        <div className="mt-14">

          <div className="flex items-center gap-3">

            <FaCalendarCheck className="text-yellow-400 text-2xl" />

            <h2 className="text-2xl font-bold">
              All Bookings
            </h2>

          </div>

          {bookings.length === 0 ? (
            <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-10 text-center mt-6">

              <p className="text-gray-400">
                No bookings available.
              </p>

            </div>
          ) : (
            <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6 mt-6">

              {bookings.map((booking) => {
                const status =
                  booking.status || "pending";

                const assignedCreatorId =
                  booking.creator?.user?._id ||
                  booking.creator?.user ||
                  "";

                const assignedCreatorName =
                  booking.creator?.user?.name ||
                  booking.creator?.name ||
                  "Not assigned";

                return (
                  <div
                    key={booking._id}
                    className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6"
                  >

                    {/* SERVICE */}

                    <div className="flex justify-between gap-4">

                      <div>

                        <p className="text-yellow-400 font-semibold">
                          {booking.service?.title ||
                            "Food Shoot"}
                        </p>

                        <h3 className="text-xl font-bold mt-1">
                          {booking.customer
                            ?.restaurant ||
                            "Restaurant"}
                        </h3>

                      </div>

                      <span
                        className={`h-fit border rounded-full px-3 py-1 text-sm capitalize ${statusStyle(
                          status
                        )}`}
                      >
                        {status ===
                        "in-progress"
                          ? "In Progress"
                          : status}
                      </span>

                    </div>

                    {/* CUSTOMER */}

                    <div className="mt-6">

                      <p className="text-xs text-gray-500 uppercase">
                        Customer
                      </p>

                      <p className="font-semibold mt-1">
                        {booking.customer?.name ||
                          booking.user?.name ||
                          "Customer"}
                      </p>

                    </div>

                    {/* DETAILS */}

                    <div className="space-y-3 mt-5 text-sm text-gray-400">

                      <div className="flex gap-3">

                        <FaStore className="text-yellow-400 mt-1 flex-shrink-0" />

                        <span>
                          {booking.customer
                            ?.restaurant ||
                            "Restaurant unavailable"}
                        </span>

                      </div>

                      <div className="flex gap-3">

                        <FaEnvelope className="text-yellow-400 mt-1 flex-shrink-0" />

                        <span className="break-all">
                          {booking.customer
                            ?.email ||
                            "Email unavailable"}
                        </span>

                      </div>

                      <div className="flex gap-3">

                        <FaPhone className="text-yellow-400 mt-1 flex-shrink-0" />

                        <span>
                          {booking.customer
                            ?.phone ||
                            "Phone unavailable"}
                        </span>

                      </div>

                      <div className="flex gap-3">

                        <FaCalendarCheck className="text-yellow-400 mt-1 flex-shrink-0" />

                        <span>
                          {booking.date ||
                            "No date"}{" "}
                          •{" "}
                          {booking.time ||
                            "No time"}
                        </span>

                      </div>

                      <div className="flex gap-3">

                        <FaMapMarkerAlt className="text-yellow-400 mt-1 flex-shrink-0" />

                        <span>
                          {booking.location ||
                            "Location unavailable"}
                        </span>

                      </div>

                    </div>

                    {/* PRICE */}

                    <div className="border-t border-zinc-800 mt-6 pt-4 flex justify-between">

                      <span className="text-gray-500">
                        Total
                      </span>

                      <span className="text-yellow-400 text-xl font-bold">
                        ₹
                        {booking.service?.price ??
                          0}
                      </span>

                    </div>

                    {/* ==================================================
                        CREATOR ASSIGNMENT
                    ================================================== */}

                    {status !== "cancelled" &&
                      status !== "completed" && (
                        <div className="mt-6">

                          <label
                            htmlFor={`creator-${booking._id}`}
                            className="text-xs text-gray-500 uppercase"
                          >
                            Assigned Creator
                          </label>

                          <select
                            id={`creator-${booking._id}`}
                            value={assignedCreatorId}
                            disabled={
                              assigningId ===
                                booking._id ||
                              creators.length === 0
                            }
                            onChange={(event) =>
                              assignCreator(
                                booking._id,
                                event.target.value
                              )
                            }
                            className="w-full mt-2 bg-black border border-zinc-700 rounded-xl px-4 py-3 outline-none focus:border-yellow-400 disabled:opacity-50"
                          >

                            <option value="">
                              {creators.length === 0
                                ? "No creators available"
                                : "Select creator"}
                            </option>

                            {creators.map(
                              (creator) => (
                                <option
                                  key={
                                    creator._id
                                  }
                                  value={
                                    creator._id
                                  }
                                >
                                  {
                                    creator.name
                                  }{" "}
                                  -{" "}
                                  {
                                    creator.email
                                  }
                                </option>
                              )
                            )}

                          </select>

                          {assignedCreatorName !==
                            "Not assigned" && (
                            <p className="text-green-400 text-sm mt-2">
                              Assigned:{" "}
                              {
                                assignedCreatorName
                              }
                            </p>
                          )}

                          {assigningId ===
                            booking._id && (
                            <p className="text-yellow-400 text-sm mt-2">
                              Assigning creator...
                            </p>
                          )}

                        </div>
                      )}

                    {/* ==================================================
                        ADMIN ACTIONS
                    ================================================== */}

                    {status === "pending" && (
                      <div className="grid grid-cols-2 gap-3 mt-6">

                        <button
                          type="button"
                          disabled={
                            updatingId ===
                            booking._id
                          }
                          onClick={() =>
                            updateStatus(
                              booking._id,
                              "confirmed"
                            )
                          }
                          className="bg-green-500/10 border border-green-500/40 text-green-400 py-3 rounded-xl hover:bg-green-500 hover:text-white transition disabled:opacity-50"
                        >
                          {updatingId ===
                          booking._id
                            ? "Updating..."
                            : "Confirm"}
                        </button>

                        <button
                          type="button"
                          disabled={
                            updatingId ===
                            booking._id
                          }
                          onClick={() =>
                            updateStatus(
                              booking._id,
                              "cancelled"
                            )
                          }
                          className="border border-red-500/40 text-red-400 py-3 rounded-xl hover:bg-red-500 hover:text-white transition disabled:opacity-50"
                        >
                          Cancel
                        </button>

                      </div>
                    )}

                    {status === "confirmed" && (
                      <div className="mt-6">

                        <div className="bg-green-500/10 border border-green-500/30 text-green-400 rounded-xl p-3 text-center text-sm">
                          Confirmed — creator can
                          start the shoot.
                        </div>

                        <button
                          type="button"
                          disabled={
                            updatingId ===
                            booking._id
                          }
                          onClick={() =>
                            updateStatus(
                              booking._id,
                              "cancelled"
                            )
                          }
                          className="w-full mt-3 border border-red-500/40 text-red-400 py-3 rounded-xl hover:bg-red-500 hover:text-white transition disabled:opacity-50"
                        >
                          Cancel Booking
                        </button>

                      </div>
                    )}

                    {status === "in-progress" && (
                      <div className="mt-6 bg-blue-500/10 border border-blue-500/30 text-blue-400 rounded-xl p-3 text-center text-sm">
                        Shoot is currently in
                        progress.
                      </div>
                    )}

                    {status === "completed" && (
                      <div className="mt-6 bg-green-500/10 border border-green-500/30 text-green-400 rounded-xl p-3 text-center text-sm">
                        Shoot completed.
                      </div>
                    )}

                    {status === "cancelled" && (
                      <div className="mt-6 bg-red-500/10 border border-red-500/30 text-red-400 rounded-xl p-3 text-center text-sm">
                        Booking cancelled.
                      </div>
                    )}

                  </div>
                );
              })}

            </div>
          )}

        </div>

      </div>

    </section>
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

export default AdminDashboard;