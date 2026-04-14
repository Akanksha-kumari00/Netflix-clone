import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Browse() {
  const [movies, setMovies] = useState([]);
  const navigate = useNavigate();

  const API_KEY = "import.meta.env.VITE_SUPABASE_ANON_KEY";

  const searches = ["batman", "avengers", "spiderman"];

  useEffect(() => {
    let allMovies = [];

    searches.forEach((query) => {
      for (let i = 1; i <= 2; i++) {
        fetch(`https://www.omdbapi.com/?s=${query}&page=${i}&apikey=${API_KEY}`)
          .then((res) => res.json())
          .then((data) => {
            if (data.Search) {
              allMovies = [...allMovies, ...data.Search];

              // ✅ remove duplicates
              const uniqueMovies = allMovies.filter(
                (movie, index, self) =>
                  index === self.findIndex((m) => m.imdbID === movie.imdbID)
              );

              setMovies(uniqueMovies);
            }
          });
      }
    });
  }, []);

  return (
    <div className="bg-black text-white min-h-screen p-6">
      <h1 className="text-3xl font-bold mb-6">Browse Movies</h1>

      {/* ✅ GRID layout (Netflix style) */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-6 gap-6">

        {movies.map((movie) => (
          <div
            key={movie.imdbID}
            className="cursor-pointer hover:scale-110 duration-300"
            onClick={() => navigate(`/movie/${movie.imdbID}`)}
          >
            {/* ✅ fallback image */}
            <img
              className="rounded-lg"
              src={
                movie.Poster !== "N/A"
                  ? movie.Poster
                  : "https://via.placeholder.com/200x300?text=No+Image"
              }
              alt={movie.Title}
            />

            <p className="mt-2 text-sm">{movie.Title}</p>
          </div>
        ))}

      </div>
    </div>
  );
}

export default Browse;