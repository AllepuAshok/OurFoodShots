import { motion } from "framer-motion";

import {
  FaCamera,
  FaVideo,
  FaInstagram,
  FaUtensils,
  FaPalette,
  FaBullhorn,
} from "react-icons/fa";

const services = [
  {
    icon: <FaCamera />,
    title: "Food Photography",
    description:
      "Professional food photography designed for restaurants, cafés and food brands.",
  },
  {
    icon: <FaVideo />,
    title: "Reels & Videos",
    description:
      "Cinematic short-form videos and reels created for social media.",
  },
  {
    icon: <FaInstagram />,
    title: "Social Media Content",
    description:
      "Engaging content designed specifically for Instagram and other platforms.",
  },
  {
    icon: <FaUtensils />,
    title: "Restaurant Shoots",
    description:
      "Complete restaurant photography including food, ambience and interiors.",
  },
  {
    icon: <FaPalette />,
    title: "Content Editing",
    description:
      "Professional photo and video editing for polished, consistent content.",
  },
  {
    icon: <FaBullhorn />,
    title: "Brand Promotion",
    description:
      "Creative promotional content to help food businesses reach more customers.",
  },
];

function Services() {
  return (
    <section
      id="services"
      className="min-h-screen bg-black text-white py-24 px-6"
    >
      <div className="max-w-7xl mx-auto">

        {/* HEADING */}

        <div className="text-center mb-16">

          <p className="text-yellow-400 font-semibold mb-3">
            OUR SERVICES
          </p>

          <h1 className="text-4xl md:text-6xl font-bold">
            Content That Makes
            <span className="text-yellow-400">
              {" "}Food Stand Out.
            </span>
          </h1>

          <p className="text-gray-400 max-w-2xl mx-auto mt-6 text-lg">
            From professional food photography to cinematic reels,
            OurFoodShots helps restaurants create content people notice.
          </p>

        </div>

        {/* SERVICE CARDS */}

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">

          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{
                opacity: 0,
                y: 30,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{
                once: true,
                amount: 0.2,
              }}
              transition={{
                duration: 0.5,
                delay: index * 0.08,
              }}
              whileHover={{
                y: -8,
                scale: 1.02,
              }}
              className="bg-zinc-900 border border-zinc-800 hover:border-yellow-400/60 rounded-3xl p-8 transition-all duration-300"
            >

              {/* ICON */}

              <div className="w-14 h-14 rounded-2xl bg-yellow-400 text-black flex items-center justify-center text-2xl mb-6">
                {service.icon}
              </div>

              {/* TITLE */}

              <h2 className="text-2xl font-bold mb-3">
                {service.title}
              </h2>

              {/* DESCRIPTION */}

              <p className="text-gray-400 leading-7">
                {service.description}
              </p>

            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Services;