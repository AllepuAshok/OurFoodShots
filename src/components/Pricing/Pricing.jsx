import { motion } from "framer-motion";
import { FaCheckCircle } from "react-icons/fa";

const plans = [
  {
    title: "Basic",
    price: "1000",
    features: [
      "20 Professional Photos",
      "1 Instagram Reel",
      "24 Hour Delivery",
      "Basic Editing",
    ],
    button: "Book Now",
    featured: false,
  },
  {
    title: "Premium",
    price: "2500",
    features: [
      "50 Professional Photos",
      "3 Instagram Reels",
      "Priority Delivery",
      "Advanced Editing",
      "Social Media Optimization",
    ],
    button: "Most Popular",
    featured: true,
  },
  {
    title: "Enterprise",
    price: "Custom",
    features: [
      "Unlimited Photos",
      "Unlimited Reels",
      "Dedicated Creator Team",
      "Brand Strategy",
      "Monthly Content Plan",
    ],
    button: "Contact Us",
    featured: false,
  },
];

function Pricing() {
  return (
    <section className="bg-zinc-950 py-24 px-6">
      <div className="max-w-7xl mx-auto">

        <h2 className="text-5xl font-bold text-center text-yellow-400">
          Choose Your Package
        </h2>

        <p className="text-center text-gray-400 mt-4 mb-16">
          Flexible pricing for cafés, restaurants, and food brands.
        </p>

        <div className="grid md:grid-cols-3 gap-8">

          {plans.map((plan, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -10, scale: 1.03 }}
              transition={{ duration: 0.3 }}
              className={`rounded-3xl p-8 border ${
                plan.featured
                  ? "border-yellow-400 bg-yellow-400/10"
                  : "border-yellow-500/20 bg-zinc-900"
              }`}
            >
              {plan.featured && (
                <div className="mb-6">
                  <span className="bg-yellow-400 text-black px-4 py-2 rounded-full text-sm font-bold">
                    MOST POPULAR
                  </span>
                </div>
              )}

              <h3 className="text-3xl font-bold text-white">
                {plan.title}
              </h3>

              <h1 className="text-5xl font-extrabold text-yellow-400 mt-5">
                {plan.price}
              </h1>

              <div className="mt-8 space-y-4">
                {plan.features.map((feature, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <FaCheckCircle className="text-yellow-400" />
                    <span className="text-gray-300">{feature}</span>
                  </div>
                ))}
              </div>

              <button
                className={`mt-10 w-full py-3 rounded-xl font-bold transition ${
                  plan.featured
                    ? "bg-yellow-400 text-black hover:bg-yellow-300"
                    : "border border-yellow-400 text-yellow-400 hover:bg-yellow-400 hover:text-black"
                }`}
              >
                {plan.button}
              </button>
            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Pricing;