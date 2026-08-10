import {
  FaInstagram,
  FaYoutube,
  FaLinkedin,
  FaFacebook,
  FaMapMarkerAlt,
  FaEnvelope,
  FaPhoneAlt,
} from "react-icons/fa";

function Footer() {

  // ============================================
  // SCROLL TO HOME SECTION
  // ============================================

  const scrollToSection = (sectionId) => {
    const section = document.getElementById(sectionId);

    if (section) {
      section.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    } else {
      window.location.href = "/";
    }
  };

  // ============================================
  // EMAIL
  // ============================================

  const handleEmail = () => {
    window.location.href =
      "mailto:support@ourfoodshots.com";
  };

  // ============================================
  // PHONE
  // ============================================

  const handlePhone = () => {
    window.location.href =
      "tel:+919989768149";
  };

  return (
    <footer className="bg-zinc-950 text-white pt-16">

      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-10">

        {/* ==================================================
            LOGO
        ================================================== */}

        <div>

          <button
            type="button"
            onClick={() => scrollToSection("home")}
            className="text-3xl font-bold text-yellow-400 hover:text-yellow-300 transition"
          >
            OurFoodShots
          </button>

          <p className="text-gray-400 mt-4 leading-7">
            Connecting restaurants with professional food
            photographers and reel creators.
          </p>

        </div>

        {/* ==================================================
            QUICK LINKS
        ================================================== */}

        <div>

          <h3 className="text-xl text-white font-semibold mb-5">
            Quick Links
          </h3>

          <ul className="space-y-3 text-gray-400">

            <li>
              <button
                type="button"
                onClick={() => scrollToSection("home")}
                className="hover:text-yellow-400 transition"
              >
                Home
              </button>
            </li>

            <li>
              <button
                type="button"
                onClick={() => scrollToSection("services")}
                className="hover:text-yellow-400 transition"
              >
                Services
              </button>
            </li>

            <li>
              <button
                type="button"
                onClick={() => scrollToSection("creators")}
                className="hover:text-yellow-400 transition"
              >
                Creators
              </button>
            </li>

            <li>
              <button
                type="button"
                onClick={() => scrollToSection("pricing")}
                className="hover:text-yellow-400 transition"
              >
                Pricing
              </button>
            </li>

            <li>
              <button
                type="button"
                onClick={() => scrollToSection("contact")}
                className="hover:text-yellow-400 transition"
              >
                Contact
              </button>
            </li>

          </ul>

        </div>

        {/* ==================================================
            CONTACT
        ================================================== */}

        <div>

          <h3 className="text-xl text-white font-semibold mb-5">
            Contact
          </h3>

          <div className="space-y-4 text-gray-400">

            {/* LOCATION */}

            <button
              type="button"
              onClick={() =>
                window.open(
                  "https://www.google.com/maps/search/?api=1&query=Hyderabad,India",
                  "_blank"
                )
              }
              className="flex items-center gap-3 hover:text-yellow-400 transition text-left"
            >
              <FaMapMarkerAlt className="text-yellow-400 shrink-0" />

              <span>
                Hyderabad, India
              </span>
            </button>

            {/* EMAIL */}

            <button
              type="button"
              onClick={handleEmail}
              className="flex items-center gap-3 hover:text-yellow-400 transition text-left"
            >
              <FaEnvelope className="text-yellow-400 shrink-0" />

              <span>
                support@ourfoodshots.com
              </span>
            </button>

            {/* PHONE */}

            <button
              type="button"
              onClick={handlePhone}
              className="flex items-center gap-3 hover:text-yellow-400 transition text-left"
            >
              <FaPhoneAlt className="text-yellow-400 shrink-0" />

              <span>
                +91 9989768149
              </span>
            </button>

          </div>

        </div>

        {/* ==================================================
            SOCIAL MEDIA
        ================================================== */}

        <div>

          <h3 className="text-xl text-white font-semibold mb-5">
            Follow Us
          </h3>

          <div className="flex gap-5 text-3xl">

            {/* INSTAGRAM */}

            <a
              href="https://instagram.com/ourfoodshots"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="text-pink-500 hover:scale-110 hover:text-pink-400 transition"
            >
              <FaInstagram />
            </a>

            {/* YOUTUBE */}

            <a
              href="https://youtube.com/@ourfoodshots"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="YouTube"
              className="text-red-500 hover:scale-110 hover:text-red-400 transition"
            >
              <FaYoutube />
            </a>

            {/* LINKEDIN */}

            <a
              href="https://www.linkedin.com/company/ourfoodshots/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="text-blue-500 hover:scale-110 hover:text-blue-400 transition"
            >
              <FaLinkedin />
            </a>

            {/* FACEBOOK */}

            <a
              href="https://facebook.com/ourfoodshots"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="text-blue-400 hover:scale-110 hover:text-blue-300 transition"
            >
              <FaFacebook />
            </a>

          </div>

        </div>

      </div>

      {/* ==================================================
          COPYRIGHT
      ================================================== */}

      <div className="border-t border-zinc-800 mt-12 py-6">

        <p className="text-center text-gray-500">
          © 2026 OurFoodShots. All Rights Reserved.
        </p>

      </div>

    </footer>
  );
}

export default Footer;