import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {
  FaCalendarAlt,
  FaClock,
  FaMapMarkerAlt,
  FaCamera,
  FaTimesCircle,
  FaCheckCircle,
  FaExclamationTriangle,
  FaUser,
  FaClipboardList,
  FaSpinner,
} from "react-icons/fa";

function MyBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [cancellingId, setCancellingId] = useState(null);
  const [bookingToCancel, setBookingToCancel] =
    useState(null);

  // ======================================================
  // LOAD BOOKINGS
  // ======================================================

  useEffect(() => {
    let ignore = false;

    const loadBookings = async () => {
      const token = localStorage.getItem("token");

      if (!token) {
        if (!ignore) {
          setError(
            "Please login to view your bookings."
          );
          setLoading(false);
        }

        return;
      }

      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          "http://localhost:5000/api/bookings/my",
          {
            method: "GET",

            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(
            data.message ||
              "Unable to load bookings."
          );
        }

        if (!ignore) {
          setBookings(
            Array.isArray(data.bookings)
              ? data.bookings
              : Array.isArray(data)
              ? data
              : []
          );
        }
      } catch (error) {
        console.error(
          "Fetch Bookings Error:",
          error
        );

        if (!ignore) {
          setError(
            error.message ||
              "Unable to connect to the booking server."
          );
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    };

    loadBookings();

    return () => {
      ignore = true;
    };
  }, []);

  // ======================================================
  // RETRY
  // ======================================================

  const handleRetry = () => {
    window.location.reload();
  };

  // ======================================================
  // OPEN CANCEL MODAL
  // ======================================================

  const openCancelModal = (bookingId) => {
    setBookingToCancel(bookingId);
  };

  // ======================================================
  // CLOSE CANCEL MODAL
  // ======================================================

  const closeCancelModal = () => {
    if (cancellingId) {
      return;
    }

    setBookingToCancel(null);
  };

  // ======================================================
  // CANCEL BOOKING
  // ======================================================

  const handleConfirmCancel = async () => {
    if (!bookingToCancel) {
      return;
    }

    const bookingId = bookingToCancel;
    const token = localStorage.getItem("token");

    if (!token) {
      setBookingToCancel(null);
      setError("Please login again.");
      return;
    }

    try {
      setCancellingId(bookingId);
      setError("");
      setMessage("");

      const response = await fetch(
        `http://localhost:5000/api/bookings/${bookingId}/cancel`,
        {
          method: "PATCH",

          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message ||
            "Unable to cancel booking."
        );
      }

      // Update booking immediately
      setBookings((previousBookings) =>
        previousBookings.map((booking) =>
          booking._id === bookingId
            ? {
                ...booking,
                status: "cancelled",
              }
            : booking
        )
      );

      setBookingToCancel(null);

      setMessage(
        "Booking cancelled successfully."
      );

      setTimeout(() => {
        setMessage("");
      }, 3000);
    } catch (error) {
      console.error(
        "Cancel Booking Error:",
        error
      );

      setBookingToCancel(null);

      setError(
        error.message ||
          "Unable to cancel booking."
      );
    } finally {
      setCancellingId(null);
    }
  };

  // ======================================================
  // STATUS STYLE
  // ======================================================

  const getStatusStyle = (status) => {
    switch (status) {
      case "confirmed":
        return "bg-green-500/10 text-green-400 border-green-500/30";

      case "in-progress":
        return "bg-blue-500/10 text-blue-400 border-blue-500/30";

      case "completed":
        return "bg-green-500/10 text-green-400 border-green-500/30";

      case "cancelled":
        return "bg-red-500/10 text-red-400 border-red-500/30";

      default:
        return "bg-yellow-400/10 text-yellow-400 border-yellow-400/30";
    }
  };

  // ======================================================
  // STATUS LABEL
  // ======================================================

  const getStatusLabel = (status) => {
    switch (status) {
      case "pending":
        return "Pending";

      case "confirmed":
        return "Confirmed";

      case "in-progress":
        return "In Progress";

      case "completed":
        return "Completed";

      case "cancelled":
        return "Cancelled";

      default:
        return status || "Pending";
    }
  };

  // ======================================================
  // LOADING
  // ======================================================

  if (loading) {
    return (
      <section className="min-h-screen bg-black text-white pt-32 px-6">

        <div className="text-center">

          <div className="w-10 h-10 border-4 border-zinc-700 border-t-yellow-400 rounded-full animate-spin mx-auto" />

          <p className="text-yellow-400 text-lg mt-5">
            Loading your bookings...
          </p>

        </div>

      </section>
    );
  }

  return (
    <section className="relative min-h-screen bg-black text-white pt-32 pb-20 px-6">

      {/* ==================================================
          SUCCESS MESSAGE
      ================================================== */}

      {message && (
        <div className="fixed top-24 left-1/2 -translate-x-1/2 z-[200] w-[90%] max-w-md">

          <div className="bg-zinc-900 border border-green-500/50 shadow-2xl rounded-2xl px-6 py-4 flex items-center gap-4">

            <div className="w-11 h-11 rounded-full bg-green-500/10 flex items-center justify-center flex-shrink-0">

              <FaCheckCircle className="text-green-400 text-2xl" />

            </div>

            <div>
              <p className="text-white font-bold">
                Booking Cancelled
              </p>

              <p className="text-green-400 text-sm mt-1">
                {message}
              </p>
            </div>

          </div>

        </div>
      )}

      {/* ==================================================
          CANCEL CONFIRMATION MODAL
      ================================================== */}

      {bookingToCancel && (
        <div className="fixed inset-0 z-[150] bg-black/80 backdrop-blur-sm flex items-center justify-center px-5">

          <div className="w-full max-w-md bg-zinc-900 border border-zinc-700 rounded-3xl p-8 shadow-2xl">

            <div className="w-16 h-16 mx-auto rounded-full bg-red-500/10 flex items-center justify-center">

              <FaExclamationTriangle className="text-red-400 text-3xl" />

            </div>

            <div className="text-center mt-5">

              <h2 className="text-2xl font-bold">
                Cancel Booking?
              </h2>

              <p className="text-gray-400 mt-3">
                Are you sure you want to cancel this
                booking?
              </p>

              <p className="text-gray-500 text-sm mt-2">
                This action cannot be undone.
              </p>

            </div>

            <div className="grid grid-cols-2 gap-3 mt-7">

              <button
                type="button"
                onClick={closeCancelModal}
                disabled={Boolean(cancellingId)}
                className="border border-zinc-700 text-white py-3 rounded-xl font-semibold hover:bg-zinc-800 transition disabled:opacity-50"
              >
                Keep Booking
              </button>

              <button
                type="button"
                onClick={handleConfirmCancel}
                disabled={Boolean(cancellingId)}
                className="bg-red-500 text-white py-3 rounded-xl font-semibold hover:bg-red-600 transition disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {cancellingId
                  ? "Cancelling..."
                  : "Yes, Cancel"}
              </button>

            </div>

          </div>

        </div>
      )}

      {/* ==================================================
          PAGE
      ================================================== */}

      <div className="max-w-6xl mx-auto">

        {/* HEADING */}

        <div className="text-center">

          <p className="text-yellow-400 font-semibold">
            OURFOODSHOTS
          </p>

          <h1 className="text-4xl md:text-6xl font-bold mt-3">
            My{" "}
            <span className="text-yellow-400">
              Bookings
            </span>
          </h1>

          <p className="text-gray-400 mt-4">
            Track and manage your food shoot
            bookings.
          </p>

        </div>

        {/* ERROR */}

        {error && (
          <div className="max-w-xl mx-auto mt-10 bg-red-500/10 border border-red-500/40 rounded-xl p-5 text-center">

            <p className="text-red-400 font-medium">
              {error}
            </p>

            <button
              type="button"
              onClick={handleRetry}
              className="mt-4 bg-red-500 text-white px-5 py-2 rounded-lg hover:bg-red-600 transition"
            >
              Try Again
            </button>

          </div>
        )}

        {/* NO BOOKINGS */}

        {!error && bookings.length === 0 && (
          <div className="text-center mt-20">

            <FaCamera className="text-yellow-400 text-6xl mx-auto" />

            <h2 className="text-2xl font-bold mt-6">
              No bookings yet
            </h2>

            <p className="text-gray-400 mt-2">
              Book your first food photography or
              reel shoot.
            </p>

            <Link
              to="/booking"
              className="inline-block mt-6 bg-yellow-400 text-black px-6 py-3 rounded-xl font-semibold hover:bg-yellow-300 transition"
            >
              Book a Shoot
            </Link>

          </div>
        )}

        {/* ==================================================
            BOOKINGS
        ================================================== */}

        {!error && bookings.length > 0 && (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-14">

            {bookings.map((booking) => {
              const status =
                booking.status?.toLowerCase() ||
                "pending";

              // Customer can cancel ONLY before shoot starts
              const canCancel =
                status === "pending" ||
                status === "confirmed";

              // Prefer assigned User account name
              const creatorName =
                booking.creator?.user?.name ||
                booking.creator?.name ||
                "Creator";

              return (
                <div
                  key={booking._id}
                  className="bg-zinc-900 border border-zinc-800 rounded-3xl p-7 hover:border-yellow-400/50 transition"
                >

                  {/* SERVICE + STATUS */}

                  <div className="flex justify-between items-start gap-4">

                    <div>

                      <p className="text-yellow-400 text-sm font-semibold">
                        {booking.service?.title ||
                          "Food Shoot"}
                      </p>

                      <h2 className="text-xl font-bold mt-2">
                        {booking.customer
                          ?.restaurant ||
                          "Restaurant"}
                      </h2>

                    </div>

                    <span
                      className={`border px-3 py-1 rounded-full text-xs whitespace-nowrap ${getStatusStyle(
                        status
                      )}`}
                    >
                      {getStatusLabel(status)}
                    </span>

                  </div>

                  {/* CREATOR */}

                  <div className="mt-6 bg-black border border-zinc-800 rounded-xl p-4">

                    <p className="text-gray-500 text-xs uppercase">
                      Assigned Creator
                    </p>

                    <div className="flex items-center gap-3 mt-2">

                      <FaUser className="text-yellow-400" />

                      <span className="font-semibold">
                        {creatorName}
                      </span>

                    </div>

                  </div>

                  {/* BOOKING DETAILS */}

                  <div className="space-y-4 mt-6 text-gray-400">

                    <div className="flex items-center gap-3">

                      <FaCalendarAlt className="text-yellow-400" />

                      <span>
                        {booking.date ||
                          "Date unavailable"}
                      </span>

                    </div>

                    <div className="flex items-center gap-3">

                      <FaClock className="text-yellow-400" />

                      <span>
                        {booking.time ||
                          "Time unavailable"}
                      </span>

                    </div>

                    <div className="flex items-start gap-3">

                      <FaMapMarkerAlt className="text-yellow-400 mt-1 flex-shrink-0" />

                      <span>
                        {booking.location ||
                          "Location unavailable"}
                      </span>

                    </div>

                  </div>

                  {/* REQUIREMENTS */}

                  {booking.customer?.requirements && (
                    <div className="mt-6 bg-black border border-zinc-800 rounded-xl p-4">

                      <div className="flex items-center gap-2">

                        <FaClipboardList className="text-yellow-400" />

                        <p className="text-gray-500 text-xs uppercase">
                          Requirements
                        </p>

                      </div>

                      <p className="text-gray-300 text-sm mt-3">
                        {
                          booking.customer
                            .requirements
                        }
                      </p>

                    </div>
                  )}

                  {/* PRICE */}

                  <div className="border-t border-zinc-800 mt-7 pt-5 flex justify-between items-center">

                    <span className="text-gray-500">
                      Total
                    </span>

                    <span className="text-yellow-400 text-2xl font-bold">
                      ₹
                      {booking.service?.price ??
                        0}
                    </span>

                  </div>

                  {/* ==================================================
                      STATUS INFORMATION
                  ================================================== */}

                  {status === "pending" && (
                    <div className="mt-6 text-center bg-yellow-400/10 border border-yellow-400/30 text-yellow-400 py-3 px-3 rounded-xl">

                      <FaClock className="inline mr-2" />

                      Waiting for confirmation

                    </div>
                  )}

                  {status === "confirmed" && (
                    <div className="mt-6 text-center bg-green-500/10 border border-green-500/30 text-green-400 py-3 px-3 rounded-xl">

                      <FaCheckCircle className="inline mr-2" />

                      Booking Confirmed

                    </div>
                  )}

                  {status === "in-progress" && (
                    <div className="mt-6 text-center bg-blue-500/10 border border-blue-500/30 text-blue-400 py-3 px-3 rounded-xl">

                      <FaSpinner className="inline mr-2 animate-spin" />

                      Shoot In Progress

                    </div>
                  )}

                  {status === "completed" && (
                    <div className="mt-6 text-center bg-green-500/10 border border-green-500/30 text-green-400 py-3 px-3 rounded-xl">

                      <FaCheckCircle className="inline mr-2" />

                      Shoot Completed

                    </div>
                  )}

                  {status === "cancelled" && (
                    <div className="mt-6 text-center bg-red-500/10 border border-red-500/30 text-red-400 py-3 px-3 rounded-xl">

                      <FaTimesCircle className="inline mr-2" />

                      Booking Cancelled

                    </div>
                  )}

                  {/* CANCEL BUTTON */}

                  {canCancel && (
                    <button
                      type="button"
                      onClick={() =>
                        openCancelModal(
                          booking._id
                        )
                      }
                      disabled={
                        cancellingId ===
                        booking._id
                      }
                      className="w-full mt-4 flex items-center justify-center gap-2 border border-red-500/50 text-red-400 py-3 rounded-xl font-semibold hover:bg-red-500 hover:text-white transition disabled:opacity-50 disabled:cursor-not-allowed"
                    >

                      <FaTimesCircle />

                      {cancellingId ===
                      booking._id
                        ? "Cancelling..."
                        : "Cancel Booking"}

                    </button>
                  )}

                </div>
              );
            })}

          </div>
        )}

      </div>

    </section>
  );
}

export default MyBookings;  