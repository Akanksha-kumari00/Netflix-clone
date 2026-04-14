import { useNavigate } from "react-router-dom";
import bgimg from "../assets/bannerbg.jpeg";

const Nav = () => {
  const navigate = useNavigate();

  return (
    <div className="relative min-h-screen text-white">

      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${bgimg})` }}
      ></div>

      <div className="absolute inset-0 bg-black/70"></div>

      <div className="relative z-10">

        {/* Navbar */}
        <div className="max-w-[1200px] mx-auto px-6 py-5 flex justify-between">
          <div className="text-3xl font-bold text-red-600">NETFLIX</div>

          <button
            onClick={() => navigate("/login")}
            className="bg-red-600 px-4 py-1 rounded"
          >
            Sign In
          </button>
        </div>

        {/* Hero */}
        <div className="flex flex-col items-center text-center mt-24 px-6">

          <h1 className="text-4xl md:text-6xl font-bold max-w-[700px]">
            Unlimited films, series and more
          </h1>

          <p className="mt-4">Starts at ₹149. Cancel anytime.</p>

          <div className="mt-6 flex flex-col sm:flex-row gap-3 w-full max-w-[600px]">

            <input
              className="flex-1 px-4 py-3 bg-black/60 border border-gray-500"
              placeholder="Email address"
            />

            <button
              onClick={() => navigate("/login")}
              className="bg-red-600 px-6 py-3 rounded"
            >
              Get Started
            </button>

          </div>
        </div>
      </div>
    </div>
  );
};

export default Nav;