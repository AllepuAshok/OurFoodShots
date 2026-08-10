import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

import {
  FaStar,
  FaMapMarkerAlt,
  FaCheckCircle,
  FaArrowLeft,
  FaUserCircle,
  FaCamera,
  FaInstagram,
  FaEnvelope,
  FaPhone,
  FaBriefcase,
} from "react-icons/fa";

const API_URL = "http://localhost:5000";

const fallbackImages = [
  "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=1000&q=85",
  "https://images.unsplash.com/photo-1554048612-b6a482bc67e5?auto=format&fit=crop&w=1000&q=85",
  "https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=1000&q=85",
  "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=1000&q=85",
  "https://images.unsplash.com/photo-1515003197210-e0cd71810b5f?auto=format&fit=crop&w=1000&q=85",
  "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1000&q=85",
];

function getImageUrl(image) {
  if (!image) return "";

  if (image.startsWith("http://") || image.startsWith("https://")) {
    return image;
  }

  return `${API_URL}${image.startsWith("/") ? "" : "/"}${image}`;
}

function CreatorProfile() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [creator, setCreator] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // ======================================================
  // LOAD CREATOR
  // ======================================================

  useEffect(() => {
    const loadCreator = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          `${API_URL}/api/users/creators`
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(
            data.message || "Unable to load creator"
          );
        }

        const creators = Array.isArray(data.creators)
          ? data.creators
          : [];

        const foundCreator = creators.find(
          (item) => String(item._id) === String(id)
        );

        if (!foundCreator) {
          throw new Error("Creator not found");
        }

        setCreator(foundCreator);
      } catch (err) {
        console.error("Creator Profile Error:", err);
        setError(
          err.message || "Unable to load creator"
        );
      } finally {
        setLoading(false);
      }
    };

    loadCreator();
  }, [id]);

  // ======================================================
  // BOOK THIS CREATOR
  // ======================================================

  const handleBookCreator = () => {
    if (!creator?._id) return;

    // Matches the Booking.jsx query-parameter flow:
    // /booking?creator=CREATOR_ID
    navigate(`/booking?creator=${creator._id}`);
  };

  // ======================================================
  // LOADING
  // ======================================================

  if (loading) {
    return (
      <section className="min-h-screen bg-black text-white pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="animate-pulse">
            <div className="h-6 w-40 bg-zinc-800 rounded mb-10" />

            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="h-[520px] bg-zinc-900 rounded-3xl" />

              <div className="space-y-5">
                <div className="h-12 w-2/3 bg-zinc-900 rounded" />
                <div className="h-6 w-1/2 bg-zinc-900 rounded" />
                <div className="h-5 w-full bg-zinc-900 rounded" />
                <div className="h-5 w-5/6 bg-zinc-900 rounded" />
                <div className="h-14 w-48 bg-zinc-900 rounded-xl mt-8" />
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  // ======================================================
  // ERROR
  // ======================================================

  if (error || !creator) {
    return (
      <section className="min-h-screen bg-black text-white pt-32 pb-20 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <FaUserCircle className="text-7xl text-zinc-700 mx-auto" />

          <h1 className="text-3xl md:text-4xl font-bold mt-6">
            Creator Not Found
          </h1>

          <p className="text-gray-400 mt-3">
            {error || "This creator does not exist."}
          </p>

          <Link
            to="/creators"
            className="inline-flex items-center gap-2 mt-8 bg-yellow-400 text-black px-6 py-3 rounded-xl font-bold hover:bg-yellow-300 transition"
          >
            <FaArrowLeft />
            Back to Creators
          </Link>
        </div>
      </section>
    );
  }

  const imageUrl = getImageUrl(creator.profileImage);

  const rating = Number(creator.rating || 0).toFixed(1);

  const isAvailable = creator.isAvailable !== false;

  return (
    <section className="min-h-screen bg-black text-white pt-28 pb-24 px-4 sm:px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto">

        {/* ==================================================
            BACK
        ================================================== */}

        <Link
          to="/creators"
          className="inline-flex items-center gap-2 text-gray-400 hover:text-yellow-400 transition mb-8"
        >
          <FaArrowLeft />
          Back to Creators
        </Link>

        {/* ==================================================
            PROFILE HERO
        ================================================== */}

        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">

          {/* IMAGE */}

          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="absolute -inset-4 bg-yellow-400/10 rounded-[2rem] blur-2xl" />

            <div className="relative aspect-[4/5] max-h-[650px] bg-zinc-900 border border-zinc-800 rounded-[2rem] overflow-hidden shadow-2xl">

              {imageUrl ? (
                <img
                  src={imageUrl}
                  alt={creator.name}
                  className="w-full h-full object-cover"
                  onError={(event) => {
                    event.currentTarget.style.display = "none";
                    const fallback = event.currentTarget.nextElementSibling;
                    if (fallback) fallback.classList.remove("hidden");
                  }}
                />
              ) : null}

              <div
                className={`absolute inset-0 items-center justify-center bg-zinc-900 ${
                  imageUrl ? "hidden" : "flex"
                }`}
              >
                <FaUserCircle className="text-yellow-400/30 text-9xl" />
              </div>

              {/* IMAGE GRADIENT */}

              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />

              {/* AVAILABILITY */}

              <div
                className={`absolute top-5 left-5 inline-flex items-center gap-2 px-4 py-2 rounded-full backdrop-blur-md text-sm font-semibold border ${
                  isAvailable
                    ? "bg-green-500/15 text-green-400 border-green-500/30"
                    : "bg-red-500/15 text-red-400 border-red-500/30"
                }`}
              >
                <span
                  className={`w-2 h-2 rounded-full ${
                    isAvailable
                      ? "bg-green-400 animate-pulse"
                      : "bg-red-400"
                  }`}
                />
                {isAvailable ? "Available for Booking" : "Currently Unavailable"}
              </div>

              {/* RATING */}

              <div className="absolute top-5 right-5 bg-black/70 backdrop-blur-md border border-white/10 px-4 py-2 rounded-full flex items-center gap-2 text-yellow-400 font-bold">
                <FaStar />
                {rating}
              </div>

              {/* IMAGE CAPTION */}

              <div className="absolute bottom-6 left-6 right-6">
                <p className="text-yellow-400 text-sm font-semibold">
                  OURFOODSHOTS CREATOR
                </p>

                <h2 className="text-3xl font-bold mt-1">
                  {creator.name}
                </h2>
              </div>
            </div>
          </motion.div>

          {/* DETAILS */}

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <p className="text-yellow-400 font-semibold tracking-widest text-sm">
              PROFESSIONAL CREATOR
            </p>

            <div className="flex items-center gap-3 mt-3">
              <h1 className="text-4xl md:text-6xl font-bold">
                {creator.name}
              </h1>

              <FaCheckCircle className="text-yellow-400 text-2xl md:text-3xl shrink-0" />
            </div>

            <p className="text-yellow-400 text-xl font-semibold mt-4">
              {creator.specialty || "Food Content Creator"}
            </p>

            {/* QUICK INFO */}

            <div className="flex flex-wrap gap-3 mt-7">
              <InfoPill
                icon={<FaMapMarkerAlt />}
                text={creator.location || "Location not added"}
              />

              <InfoPill
                icon={<FaStar />}
                text={`${rating} Rating`}
              />

              <InfoPill
                icon={<FaBriefcase />}
                text={creator.experience || "New Creator"}
              />
            </div>

            {/* BIO */}

            <p className="text-gray-400 leading-8 text-lg mt-8">
              {creator.bio ||
                `${creator.name} is an OurFoodShots food content creator ready to create professional content for your brand.`}
            </p>

            {/* CONTACT */}

            <div className="space-y-3 mt-7">
              {creator.phone && (
                <a
                  href={`tel:${creator.phone}`}
                  className="flex items-center gap-3 text-gray-400 hover:text-yellow-400 transition"
                >
                  <FaPhone className="text-yellow-400" />
                  {creator.phone}
                </a>
              )}

              {creator.email && (
                <a
                  href={`mailto:${creator.email}`}
                  className="flex items-center gap-3 text-gray-400 hover:text-yellow-400 transition"
                >
                  <FaEnvelope className="text-yellow-400" />
                  {creator.email}
                </a>
              )}

              {creator.instagram && (
                <a
                  href={
                    creator.instagram.startsWith("http")
                      ? creator.instagram
                      : `https://instagram.com/${creator.instagram.replace("@", "")}`
                  }
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3 text-gray-400 hover:text-yellow-400 transition"
                >
                  <FaInstagram className="text-yellow-400" />
                  {creator.instagram}
                </a>
              )}
            </div>

            {/* ACTION */}

            {isAvailable ? (
              <button
                type="button"
                onClick={handleBookCreator}
                className="mt-9 w-full sm:w-auto bg-yellow-400 text-black px-9 py-4 rounded-xl font-bold text-lg hover:bg-yellow-300 hover:scale-[1.03] transition-all shadow-lg shadow-yellow-400/10"
              >
                Book {creator.name}
              </button>
            ) : (
              <button
                type="button"
                disabled
                className="mt-9 w-full sm:w-auto bg-zinc-800 text-gray-500 px-9 py-4 rounded-xl font-bold text-lg cursor-not-allowed"
              >
                Currently Unavailable
              </button>
            )}
          </motion.div>
        </div>

        {/* ==================================================
            STATS
        ================================================== */}

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-16"
        >
          <StatCard
            value={rating}
            label="Rating"
            icon={<FaStar />}
          />

          <StatCard
            value={creator.experience || "New"}
            label="Experience"
            icon={<FaBriefcase />}
          />

          <StatCard
            value={creator.location || "—"}
            label="Based In"
            icon={<FaMapMarkerAlt />}
          />

          <StatCard
            value={isAvailable ? "Yes" : "No"}
            label="Available"
            icon={<FaCheckCircle />}
          />
        </motion.div>

        {/* ==================================================
            PORTFOLIO
        ================================================== */}

        <div className="mt-24">

          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <div>
              <p className="text-yellow-400 font-semibold tracking-widest text-sm">
                CREATIVE WORK
              </p>

              <h2 className="text-3xl md:text-5xl font-bold mt-2">
                Creator{" "}
                <span className="text-yellow-400">
                  Portfolio
                </span>
              </h2>

              <p className="text-gray-400 mt-3">
                A glimpse of the visual style we create for food brands.
              </p>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-5 mt-10">
            {fallbackImages.map((image, index) => (
              <motion.div
                key={image}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.4,
                  delay: index * 0.06,
                }}
                whileHover={{ y: -6 }}
                className="group relative h-64 rounded-2xl overflow-hidden border border-zinc-800 bg-zinc-900"
              >
                <img
                  src={image}
                  alt={`Food portfolio ${index + 1}`}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

                <div className="absolute bottom-4 left-4 flex items-center gap-2 text-white font-semibold">
                  <FaCamera className="text-yellow-400" />
                  Food Story {index + 1}
                </div>
              </motion.div>
            ))}
          </div>

        </div>

        {/* ==================================================
            BOTTOM CTA
        ================================================== */}

        {isAvailable && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-20 rounded-3xl border border-yellow-400/20 bg-gradient-to-r from-yellow-400/10 via-zinc-900 to-yellow-400/5 p-8 md:p-12 text-center"
          >
            <FaCamera className="text-yellow-400 text-4xl mx-auto" />

            <h2 className="text-3xl md:text-4xl font-bold mt-5">
              Ready to create something amazing?
            </h2>

            <p className="text-gray-400 mt-3 max-w-2xl mx-auto">
              Book {creator.name} and give your restaurant the visual content it deserves.
            </p>

            <button
              type="button"
              onClick={handleBookCreator}
              className="mt-7 bg-yellow-400 text-black px-8 py-4 rounded-xl font-bold hover:bg-yellow-300 transition"
            >
              Book This Creator
            </button>
          </motion.div>
        )}

      </div>
    </section>
  );
}

// ======================================================
// INFO PILL
// ======================================================

function InfoPill({ icon, text }) {
  return (
    <span className="inline-flex items-center gap-2 bg-zinc-900 border border-zinc-800 px-4 py-2.5 rounded-xl text-gray-300 text-sm">
      <span className="text-yellow-400">
        {icon}
      </span>
      {text}
    </span>
  );
}

// ======================================================
// STAT CARD
// ======================================================

function StatCard({ value, label, icon }) {
  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 text-center">
      <div className="text-yellow-400 flex justify-center text-xl">
        {icon}
      </div>

      <p className="text-white font-bold text-xl mt-3 truncate">
        {value}
      </p>

      <p className="text-gray-500 text-sm mt-1">
        {label}
      </p>
    </div>
  );
}

export default CreatorProfile;