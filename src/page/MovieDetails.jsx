import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";

function MovieDetails() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);

  const API_KEY = "a52e0e72";

  useEffect(() => {
    fetch(`https://www.omdbapi.com/?i=${id}&apikey=${API_KEY}`)
      .then((res) => res.json())
      .then((data) => setMovie(data));
  }, [id]);

  if (!movie) return <div className="text-white">Loading...</div>;

  const trailerUrl = `https://www.youtube.com/results?search_query=${movie.Title} trailer`;

  return (
    <div className="bg-black text-white min-h-screen p-6">

      <div className="flex gap-10">

        <img className="w-[300px] rounded" src={movie.Poster} alt={movie.Title} />

        <div>
          <h1 className="text-4xl font-bold">{movie.Title}</h1>

          <p className="mt-4">{movie.Plot}</p>

          <p className="mt-4">⭐ {movie.imdbRating}</p>
          <p>🎬 {movie.Genre}</p>
          <p>📅 {movie.Year}</p>

          <a
            href={trailerUrl}
            target="_blank"
            rel="noreferrer"
            className="bg-red-600 px-6 py-2 rounded mt-4 inline-block"
          >
            ▶ Watch Trailer
          </a>

        </div>
      </div>
    </div>
  );
}

export default MovieDetails;