import trend1 from "../assets/trend1.jpg";
import trend2 from "../assets/trend2.jpg";
import trend3 from "../assets/trend3.jpg";
import trend4 from "../assets/trend4.jpg";
import trend5 from "../assets/trend5.jpg";
import trend6 from "../assets/trend6.jpg";
import trend7 from "../assets/trend7.jpg";
import trend8 from "../assets/trend8.jpg";

function Trends() {
  const movies = [
    { id: 1, url: trend1 },
    { id: 2, url: trend2 },
    { id: 3, url: trend3 },
    { id: 4, url: trend4 },
    { id: 5, url: trend5 },
    { id: 6, url: trend6 },
    { id: 7, url: trend7 },
    { id: 8, url: trend8 },
  ];

  return (
    <div className="py-16">

      {/* ✅ Container */}
      <div className="max-w-[1200px] mx-auto px-6">

        <div className="font-bold text-3xl mb-6">
          Trending now
        </div>

        {/* ✅ Scroll container */}
        <div className="flex gap-6 overflow-x-auto scroll-smooth no-scrollbar cursor-grab">

          {movies.map((movie) => (
            <div key={movie.id} className="relative flex-shrink-0">

              <img
                className="rounded-xl w-[160px] hover:scale-105 transition duration-300"
                src={movie.url}
                alt=""
              />

              <div className="text-7xl font-bold absolute bottom-0 left-[-15px] text-white opacity-80">
                {movie.id}
              </div>

            </div>
          ))}

        </div>

      </div>
    </div>
  );
}
export default Trends;