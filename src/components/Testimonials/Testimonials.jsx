import { motion } from "framer-motion";
import { FaStar } from "react-icons/fa";

const testimonials = [
  {
    id: 1,
    name: "Spice Villa",
    owner: "Restaurant Owner",
    review:
      "OurFoodShots transformed our Instagram. We saw more customer engagement after using their food photography services.",
  },
  {
    id: 2,
    name: "Burger House",
    owner: "Cafe Manager",
    review:
      "The reel creator delivered amazing videos. Booking was simple and the results exceeded our expectations.",
  },
  {
    id: 3,
    name: "Royal Biryani",
    owner: "Restaurant Owner",
    review:
      "Professional team, fast delivery, and stunning food photos. Highly recommended!",
  },
];

function Testimonials() {
  return (
    <section className="bg-black py-24 px-6">
      <div className="max-w-7xl mx-auto">

        <h2 className="text-5xl font-bold text-center text-yellow-400">
          What Our Clients Say
        </h2>

        <p className="text-center text-gray-400 mt-4 mb-14">
          Trusted by restaurants and cafés.
        </p>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((item) => (
            <motion.div
              key={item.id}
              whileHover={{ y: -8 }}
              transition={{ duration: 0.3 }}
              className="bg-zinc-900 rounded-3xl p-8 border border-yellow-500/20"
            >
              <div className="flex text-yellow-400 gap-1 mb-4">
                <FaStar />
                <FaStar />
                <FaStar />
                <FaStar />
                <FaStar />
              </div>

              <p className="text-gray-300 italic">
                "{item.review}"
              </p>

              <div className="mt-6">
                <h3 className="text-white font-bold">
                  {item.name}
                </h3>
                <p className="text-gray-500 text-sm">
                  {item.owner}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Testimonials;