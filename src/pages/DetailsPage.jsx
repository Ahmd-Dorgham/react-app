import { useContext } from "react";
import { useParams, Link } from "react-router-dom";
import { MoviesContext } from "../contexts/MoviesContext";

const DetailsPage = () => {
  const { id } = useParams();

  const { movies, loading } = useContext(MoviesContext);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-96">
        <p className="text-white text-2xl">Loading... 🎬</p>
      </div>
    );
  }

  const movie = movies.find((m) => m.id === Number(id));

  if (!movie) {
    return (
      <div className="flex flex-col justify-center items-center h-96 gap-4">
        <p className="text-white text-2xl">Movie not found 😢</p>
        <Link to="/" className="bg-yellow-400 text-gray-900 px-6 py-2 rounded-lg font-semibold hover:bg-yellow-300 transition">
          Go Home
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="bg-gray-800 rounded-xl overflow-hidden shadow-2xl max-w-4xl mx-auto md:flex">
        <img src={movie.image} alt={movie.title} className="w-full md:w-80 object-cover" />

        <div className="p-8 flex flex-col justify-center">
          <h1 className="text-3xl font-bold text-white mb-4">{movie.title}</h1>
          <p className="text-gray-300 mb-6 leading-relaxed">{movie.overview}</p>

          <div className="flex flex-col gap-2 mb-6">
            <p className="text-yellow-400">⭐ Rating: {movie.rating} / 10</p>
            <p className="text-gray-400">📅 Release Date: {movie.release_date}</p>
          </div>

          <Link to="/" className="bg-yellow-400 text-gray-900 px-6 py-3 rounded-lg font-semibold hover:bg-yellow-300 transition text-center w-fit">
            ← Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
};

export default DetailsPage;
