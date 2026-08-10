import { motion } from "framer-motion";
import {
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaInstagram,
} from "react-icons/fa";

function Contact() {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Message submitted! Backend connection will be added later.");
  };

  return (
    <section className="min-h-screen bg-black text-white pt-32 pb-24 px-6">
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-16">
          <p className="text-yellow-400 font-semibold">
            CONTACT US
          </p>

          <h1 className="text-4xl md:text-6xl font-bold mt-3">
            Let's Create Something{" "}
            <span className="text-yellow-400">Delicious.</span>
          </h1>

          <p className="text-gray-400 max-w-2xl mx-auto mt-5">
            Have questions or want to book a shoot? Send us a message
            and our team will get back to you.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-10">

          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8 md:p-10"
          >
            <h2 className="text-3xl font-bold">
              Get in <span className="text-yellow-400">Touch</span>
            </h2>

            <p className="text-gray-400 mt-4 mb-10">
              Contact OurFoodShots for bookings, creator partnerships,
              collaborations or general enquiries.
            </p>

            <div className="space-y-7">

              <div className="flex gap-4 items-center">
                <div className="bg-yellow-400 text-black p-4 rounded-xl">
                  <FaEnvelope />
                </div>

                <div>
                  <p className="text-gray-500 text-sm">Email</p>
                  <p>support@ourfoodshots.com</p>
                </div>
              </div>

              <div className="flex gap-4 items-center">
                <div className="bg-yellow-400 text-black p-4 rounded-xl">
                  <FaPhoneAlt />
                </div>

                <div>
                  <p className="text-gray-500 text-sm">Phone</p>
                  <p>+91 9989768149</p>
                </div>
              </div>

              <div className="flex gap-4 items-center">
                <div className="bg-yellow-400 text-black p-4 rounded-xl">
                  <FaMapMarkerAlt />
                </div>

                <div>
                  <p className="text-gray-500 text-sm">Location</p>
                  <p>Hyderabad, India</p>
                </div>
              </div>

              <div className="flex gap-4 items-center">
                <div className="bg-yellow-400 text-black p-4 rounded-xl">
                  <FaInstagram />
                </div>

                <div>
                  <p className="text-gray-500 text-sm">Instagram</p>
                  <p>@ourfoodshots</p>
                </div>
              </div>

            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.form
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            onSubmit={handleSubmit}
            className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8 md:p-10"
          >
            <h2 className="text-3xl font-bold mb-8">
              Send a <span className="text-yellow-400">Message</span>
            </h2>

            <div className="space-y-5">

              <div>
                <label className="block text-gray-400 mb-2">
                  Your Name
                </label>

                <input
                  type="text"
                  required
                  placeholder="Enter your name"
                  className="w-full bg-black border border-zinc-700 rounded-xl px-4 py-4 outline-none focus:border-yellow-400"
                />
              </div>

              <div>
                <label className="block text-gray-400 mb-2">
                  Email Address
                </label>

                <input
                  type="email"
                  required
                  placeholder="Enter your email"
                  className="w-full bg-black border border-zinc-700 rounded-xl px-4 py-4 outline-none focus:border-yellow-400"
                />
              </div>

              <div>
                <label className="block text-gray-400 mb-2">
                  Phone Number
                </label>

                <input
                  type="tel"
                  placeholder="Enter your phone number"
                  className="w-full bg-black border border-zinc-700 rounded-xl px-4 py-4 outline-none focus:border-yellow-400"
                />
              </div>

              <div>
                <label className="block text-gray-400 mb-2">
                  Message
                </label>

                <textarea
                  required
                  rows="5"
                  placeholder="Tell us what you need..."
                  className="w-full bg-black border border-zinc-700 rounded-xl px-4 py-4 outline-none focus:border-yellow-400 resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-yellow-400 text-black py-4 rounded-xl font-bold hover:bg-yellow-300 transition"
              >
                Send Message
              </button>

            </div>
          </motion.form>

        </div>
      </div>
    </section>
  );
}

export default Contact;