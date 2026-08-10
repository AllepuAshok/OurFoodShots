import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

import {
  FaStar,
  FaMapMarkerAlt,
  FaCamera,
  FaArrowRight,
  FaCheckCircle,
  FaUserCircle,
} from "react-icons/fa";

// ======================================================
// BACKEND URL
// ======================================================

const API_URL = "http://localhost:5000";

// ======================================================
// REALISTIC FALLBACK IMAGES
// Used only when creator has no profile image
// ======================================================

const fallbackImages = [
  "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=900&q=85",

  "https://images.unsplash.com/photo-1554048612-b6a482bc67e5?auto=format&fit=crop&w=900&q=85",

  "https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=900&q=85",

  "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=900&q=85",
];

// ======================================================
// IMAGE URL HELPER
// ======================================================

const getCreatorImage = (creator, index) => {
  if (creator.profileImage) {
    if (creator.profileImage.startsWith("http")) {
      return creator.profileImage;
    }

    return `${API_URL}${creator.profileImage}`;
  }

  return fallbackImages[
    index % fallbackImages.length
  ];
};

// ======================================================
// FEATURED CREATORS
// ======================================================

function FeaturedCreators() {
  const [creators, setCreators] = useState([]);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState("");

  // ====================================================
  // LOAD CREATORS
  // ====================================================

  useEffect(() => {
    let cancelled = false;

    const loadCreators = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          `${API_URL}/api/users/creators`
        );

        const data =
          await response.json();

        if (!response.ok) {
          throw new Error(
            data.message ||
              "Unable to load creators."
          );
        }

        if (!cancelled) {
          const creatorList =
            Array.isArray(data.creators)
              ? data.creators
              : [];

          // Show maximum 6 featured creators
          setCreators(
            creatorList.slice(0, 6)
          );
        }
      } catch (err) {
        console.error(
          "Featured Creators Error:",
          err
        );

        if (!cancelled) {
          setError(
            err.message ||
              "Unable to load creators."
          );
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    loadCreators();

    return () => {
      cancelled = true;
    };
  }, []);

  // ====================================================
  // LOADING
  // ====================================================

  if (loading) {
    return (
      <section
        id="creators"
        className="bg-black text-white py-24 px-6"
      >
        <div className="max-w-7xl mx-auto">

          <SectionHeading />

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">

            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="bg-zinc-900 border border-zinc-800 rounded-3xl overflow-hidden animate-pulse"
              >

                <div className="h-72 bg-zinc-800" />

                <div className="p-6 space-y-4">

                  <div className="h-6 bg-zinc-800 rounded w-2/3" />

                  <div className="h-4 bg-zinc-800 rounded w-1/2" />

                  <div className="h-4 bg-zinc-800 rounded w-full" />

                  <div className="h-12 bg-zinc-800 rounded-xl" />

                </div>

              </div>
            ))}

          </div>

        </div>
      </section>
    );
  }

  // ====================================================
  // ERROR
  // ====================================================

  if (error) {
    return (
      <section
        id="creators"
        className="bg-black text-white py-24 px-6"
      >
        <div className="max-w-3xl mx-auto text-center">

          <SectionHeading />

          <div className="mt-10 bg-zinc-900 border border-red-500/30 rounded-3xl p-10">

            <FaCamera className="text-red-400 text-4xl mx-auto" />

            <h3 className="text-xl font-bold mt-5">
              Unable to load creators
            </h3>

            <p className="text-gray-400 mt-3">
              {error}
            </p>

            <button
              type="button"
              onClick={() =>
                window.location.reload()
              }
              className="mt-6 bg-yellow-400 text-black px-6 py-3 rounded-xl font-bold hover:bg-yellow-300 transition"
            >
              Try Again
            </button>

          </div>

        </div>
      </section>
    );
  }

  // ====================================================
  // EMPTY
  // ====================================================

  if (creators.length === 0) {
    return (
      <section
        id="creators"
        className="bg-black text-white py-24 px-6"
      >
        <div className="max-w-3xl mx-auto text-center">

          <SectionHeading />

          <div className="mt-10 bg-zinc-900 border border-zinc-800 rounded-3xl p-10">

            <FaUserCircle className="text-yellow-400/60 text-6xl mx-auto" />

            <h3 className="text-2xl font-bold mt-5">
              Creators Coming Soon
            </h3>

            <p className="text-gray-400 mt-3">
              Professional food creators will
              appear here once they join
              OurFoodShots.
            </p>

          </div>

        </div>
      </section>
    );
  }

  // ====================================================
  // MAIN
  // ====================================================

  return (
    <section
      id="creators"
      className="relative bg-black text-white py-24 px-6 overflow-hidden"
    >

      {/* BACKGROUND EFFECTS */}

      <div className="absolute inset-0 pointer-events-none">

        <div className="absolute top-20 left-10 w-72 h-72 bg-yellow-400/5 rounded-full blur-3xl" />

        <div className="absolute bottom-10 right-10 w-80 h-80 bg-yellow-400/5 rounded-full blur-3xl" />

      </div>

      <div className="relative max-w-7xl mx-auto">

        {/* ==================================================
            HEADING
        ================================================== */}

        <SectionHeading />

        {/* ==================================================
            CREATOR CARDS
        ================================================== */}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7 mt-14">

          {creators.map(
            (creator, index) => (
              <CreatorCard
                key={creator._id}
                creator={creator}
                index={index}
              />
            )
          )}

        </div>

        {/* ==================================================
            VIEW ALL
        ================================================== */}

        <motion.div
          initial={{
            opacity: 0,
            y: 20,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
          }}
          className="flex justify-center mt-12"
        >

          <Link
            to="/creators"
            className="group inline-flex items-center gap-3 border border-yellow-400/50 text-yellow-400 px-7 py-3.5 rounded-xl font-semibold hover:bg-yellow-400 hover:text-black transition-all duration-300"
          >
            View All Creators

            <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
          </Link>

        </motion.div>

      </div>

    </section>
  );
}

// ======================================================
// SECTION HEADING
// ======================================================

function SectionHeading() {
  return (
    <div className="text-center max-w-3xl mx-auto">

      <motion.p
        initial={{
          opacity: 0,
          y: 15,
        }}
        whileInView={{
          opacity: 1,
          y: 0,
        }}
        viewport={{
          once: true,
        }}
        className="text-yellow-400 font-semibold tracking-widest text-sm"
      >
        OUR CREATIVE TEAM
      </motion.p>

      <motion.h2
        initial={{
          opacity: 0,
          y: 20,
        }}
        whileInView={{
          opacity: 1,
          y: 0,
        }}
        viewport={{
          once: true,
        }}
        transition={{
          delay: 0.1,
        }}
        className="text-4xl md:text-6xl font-bold mt-3"
      >
        Meet Our{" "}
        <span className="text-yellow-400">
          Featured Creators
        </span>
      </motion.h2>

      <motion.p
        initial={{
          opacity: 0,
          y: 15,
        }}
        whileInView={{
          opacity: 1,
          y: 0,
        }}
        viewport={{
          once: true,
        }}
        transition={{
          delay: 0.2,
        }}
        className="text-gray-400 mt-5 text-base md:text-lg leading-7"
      >
        Discover talented photographers,
        videographers and food content creators
        ready to make your brand stand out.
      </motion.p>

    </div>
  );
}

// ======================================================
// CREATOR CARD
// ======================================================

function CreatorCard({
  creator,
  index,
}) {
  const image =
    getCreatorImage(
      creator,
      index
    );

  const rating =
    Number(
      creator.rating || 0
    ).toFixed(1);

  const isAvailable =
    creator.isAvailable !== false;

  return (
    <motion.article
      initial={{
        opacity: 0,
        y: 40,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{
        once: true,
        amount: 0.15,
      }}
      transition={{
        duration: 0.5,
        delay: index * 0.08,
      }}
      whileHover={{
        y: -10,
      }}
      className="group bg-zinc-900 border border-zinc-800 hover:border-yellow-400/60 rounded-3xl overflow-hidden shadow-xl hover:shadow-yellow-400/10 transition-all duration-500"
    >

      {/* ==================================================
          IMAGE
      ================================================== */}

      <div className="relative h-72 overflow-hidden bg-zinc-800">

        <img
          src={image}
          alt={`${creator.name} - ${creator.specialty || "Food Creator"}`}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          onError={(event) => {
            event.currentTarget.src =
              fallbackImages[
                index %
                  fallbackImages.length
              ];
          }}
        />

        {/* DARK GRADIENT */}

        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/10 to-transparent" />

        {/* AVAILABILITY */}

        <div className="absolute top-4 left-4">

          <span
            className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full backdrop-blur-md text-xs font-semibold ${
              isAvailable
                ? "bg-green-500/15 text-green-400 border border-green-500/30"
                : "bg-red-500/15 text-red-400 border border-red-500/30"
            }`}
          >

            <span
              className={`w-2 h-2 rounded-full ${
                isAvailable
                  ? "bg-green-400 animate-pulse"
                  : "bg-red-400"
              }`}
            />

            {isAvailable
              ? "Available"
              : "Unavailable"}

          </span>

        </div>

        {/* RATING */}

        <div className="absolute top-4 right-4 bg-black/70 backdrop-blur-md px-3 py-1.5 rounded-full flex items-center gap-1.5 text-yellow-400 text-sm font-bold">

          <FaStar />

          {rating}

        </div>

        {/* CREATOR NAME OVER IMAGE */}

        <div className="absolute bottom-5 left-5 right-5">

          <div className="flex items-center gap-2">

            <h3 className="text-2xl font-bold text-white truncate">
              {creator.name}
            </h3>

            <FaCheckCircle className="text-yellow-400 shrink-0" />

          </div>

          <p className="text-yellow-400 font-medium mt-1">
            {creator.specialty ||
              "Food Content Creator"}
          </p>

        </div>

      </div>

      {/* ==================================================
          CONTENT
      ================================================== */}

      <div className="p-6">

        {/* LOCATION */}

        <div className="flex items-center gap-2 text-gray-400 text-sm">

          <FaMapMarkerAlt className="text-yellow-400" />

          <span className="truncate">
            {creator.location ||
              "Location not added"}
          </span>

        </div>

        {/* EXPERIENCE */}

        {creator.experience && (
          <p className="text-gray-500 text-sm mt-3">
            {creator.experience} experience
          </p>
        )}

        {/* BIO */}

        {creator.bio && (
          <p className="text-gray-400 text-sm leading-6 mt-4 line-clamp-2">
            {creator.bio}
          </p>
        )}

        {/* BUTTONS */}

        <div className="grid grid-cols-2 gap-3 mt-6">

          {/* VIEW PROFILE */}

          <Link
            to={`/creators/${creator._id}`}
            className="flex items-center justify-center gap-2 border border-zinc-700 text-white py-3 rounded-xl font-semibold hover:border-yellow-400 hover:text-yellow-400 transition-all duration-300"
          >
            View Profile
          </Link>

          {/* BOOK */}

          <Link
            to={`/booking?creator=${creator._id}`}
            className={`flex items-center justify-center gap-2 py-3 rounded-xl font-bold transition-all duration-300 ${
              isAvailable
                ? "bg-yellow-400 text-black hover:bg-yellow-300 hover:scale-[1.02]"
                : "bg-zinc-800 text-gray-500 cursor-not-allowed pointer-events-none"
            }`}
          >
            Book Creator
          </Link>

        </div>

      </div>

    </motion.article>
  );
}

export default FeaturedCreators;