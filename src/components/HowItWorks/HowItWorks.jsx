import { motion } from "framer-motion";
import { FaSearch, FaCalendarCheck, FaCamera } from "react-icons/fa";

function HowItWorks() {
  const steps = [
    {
      icon: <FaSearch size={40} />,
      title: "Find a Creator",
      desc: "Browse professional food photographers and reel creators near your location.",
    },
    {
      icon: <FaCalendarCheck size={40} />,
      title: "Book a Shoot",
      desc: "Select your preferred creator, choose a date, and confirm your booking.",
    },
    {
      icon: <FaCamera size={40} />,
      title: "Get Amazing Content",
      desc: "Receive high-quality photos and cinematic reels ready for social media.",
    },
  ];

  return (
    <section className="bg-zinc-950 py-24 px-6">
      <div className="max-w-7xl mx-auto">

        <h2 className="text-5xl font-bold text-center text-yellow-400">
          How It Works
        </h2>

        <p className="text-center text-gray-400 mt-4 mb-16">
          Get professional food content in just three easy steps.
        </p>

        <div className="grid md:grid-cols-3 gap-8">

          {steps.map((step, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -10 }}
              transition={{ duration: 0.3 }}
              className="bg-zinc-900 rounded-3xl p-8 text-center border border-yellow-500/20 hover:border-yellow-400"
            >
              <div className="text-yellow-400 flex justify-center mb-6">
                {step.icon}
              </div>

              <h3 className="text-2xl font-bold text-white mb-4">
                {step.title}
              </h3>

              <p className="text-gray-400">
                {step.desc}
              </p>
            </motion.div>
          ))}

        </div>
      </div>
    </section>
  );
}

export default HowItWorks;