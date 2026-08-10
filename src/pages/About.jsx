import { motion } from "framer-motion";
import {
  FaCamera,
  FaUsers,
  FaUtensils,
  FaHeart,
} from "react-icons/fa";

function About() {
  return (
    <section className="min-h-screen bg-black text-white pt-32 pb-24 px-6">
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <p className="text-yellow-400 font-semibold">
            ABOUT US
          </p>

          <h1 className="text-4xl md:text-6xl font-bold mt-3">
            We Make Food{" "}
            <span className="text-yellow-400">
              Look Irresistible.
            </span>
          </h1>

          <p className="max-w-3xl mx-auto text-gray-400 text-lg mt-6 leading-8">
            OurFoodShots connects restaurants, cafés and food brands
            with talented photographers, videographers and content
            creators who know how to turn great food into powerful
            visual content.
          </p>
        </motion.div>

        {/* Mission */}

        <div className="grid lg:grid-cols-2 gap-12 items-center mt-24">

          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <p className="text-yellow-400 font-semibold">
              OUR MISSION
            </p>

            <h2 className="text-4xl font-bold mt-3">
              Helping Food Businesses
              <span className="text-yellow-400">
                {" "}Grow Visually
              </span>
            </h2>

            <p className="text-gray-400 mt-6 leading-8">
              Great food deserves great presentation. Our goal is to
              make professional food content easy to discover, book
              and manage.
            </p>

            <p className="text-gray-400 mt-4 leading-8">
              Restaurants can discover talented creators while
              creators get opportunities to showcase their skills,
              build portfolios and work with food businesses.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-zinc-900 border border-yellow-500/20 rounded-3xl p-10"
          >
            <FaCamera className="text-yellow-400 text-6xl mb-6" />

            <h3 className="text-3xl font-bold">
              Food. Creativity. Growth.
            </h3>

            <p className="text-gray-400 mt-4 leading-7">
              One platform bringing food businesses and creative
              professionals together.
            </p>
          </motion.div>

        </div>

        {/* Values */}

        <div className="mt-24">

          <div className="text-center">
            <p className="text-yellow-400 font-semibold">
              WHY WE EXIST
            </p>

            <h2 className="text-4xl font-bold mt-3">
              Built for the{" "}
              <span className="text-yellow-400">
                Food Community
              </span>
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-7 mt-12">

            <motion.div
              whileHover={{ y: -8 }}
              className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8"
            >
              <FaUtensils className="text-yellow-400 text-4xl" />

              <h3 className="text-2xl font-bold mt-6">
                For Restaurants
              </h3>

              <p className="text-gray-400 mt-3">
                Find professional creators who can make your food,
                ambience and brand stand out online.
              </p>
            </motion.div>

            <motion.div
              whileHover={{ y: -8 }}
              className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8"
            >
              <FaUsers className="text-yellow-400 text-4xl" />

              <h3 className="text-2xl font-bold mt-6">
                For Creators
              </h3>

              <p className="text-gray-400 mt-3">
                Showcase your portfolio, connect with businesses and
                discover new opportunities.
              </p>
            </motion.div>

            <motion.div
              whileHover={{ y: -8 }}
              className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8"
            >
              <FaHeart className="text-yellow-400 text-4xl" />

              <h3 className="text-2xl font-bold mt-6">
                Built With Passion
              </h3>

              <p className="text-gray-400 mt-3">
                We combine food, photography and technology to build
                better connections between businesses and creators.
              </p>
            </motion.div>

          </div>
        </div>

      </div>
    </section>
  );
}

export default About;