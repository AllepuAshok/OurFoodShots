import { Link } from "react-router-dom";
import { FaHome } from "react-icons/fa";

function NotFound() {
  return (
    <section className="min-h-screen bg-black text-white flex items-center justify-center px-6">
      <div className="text-center">

        <h1 className="text-8xl md:text-9xl font-bold text-yellow-400">
          404
        </h1>

        <h2 className="text-3xl md:text-4xl font-bold mt-5">
          Oops! Page Not Found
        </h2>

        <p className="text-gray-400 mt-4 max-w-md mx-auto">
          The page you're looking for doesn't exist or may have been moved.
        </p>

        <Link
          to="/"
          className="inline-flex items-center gap-2 mt-8 bg-yellow-400 text-black px-7 py-4 rounded-xl font-bold hover:bg-yellow-300 transition"
        >
          <FaHome />
          Back to Home
        </Link>

      </div>
    </section>
  );
}

export default NotFound;