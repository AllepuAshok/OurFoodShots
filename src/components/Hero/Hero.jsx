import { Link } from "react-router-dom";

function Hero() {
  const handleExplore = () => {
    const creatorsSection =
      document.getElementById("creators");

    if (creatorsSection) {
      creatorsSection.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  return (
    <section
      id="home"
      className="min-h-screen bg-gradient-to-br from-black via-zinc-900 to-black flex items-center justify-center text-center px-6 pt-20"
    >
      <div className="max-w-4xl mx-auto">

        {/* HEADING */}

        <p className="text-yellow-400 font-semibold text-sm md:text-base mb-4">
          PREMIUM FOOD CONTENT
        </p>

        <h1 className="text-5xl md:text-7xl font-extrabold text-yellow-400 leading-tight">
          Capture Every Bite
        </h1>

        {/* DESCRIPTION */}

        <p className="text-gray-300 text-lg md:text-xl mt-6 max-w-2xl mx-auto leading-relaxed">
          Book professional food photographers and reel creators for your
          restaurant. Grow your brand with premium food content.
        </p>

        {/* BUTTONS */}

        <div className="mt-10 flex flex-col sm:flex-row justify-center gap-5">

          {/* BOOK A SHOOT */}

          <Link
            to="/booking"
            className="bg-yellow-400 text-black px-8 py-4 rounded-xl font-bold hover:bg-yellow-300 hover:scale-105 transition duration-300"
          >
            Book a Shoot
          </Link>

          {/* EXPLORE */}

          <button
            type="button"
            onClick={handleExplore}
            className="border border-yellow-400 text-yellow-400 px-8 py-4 rounded-xl font-bold hover:bg-yellow-400 hover:text-black hover:scale-105 transition duration-300"
          >
            Explore
          </button>

        </div>

      </div>
    </section>
  );
}

export default Hero;