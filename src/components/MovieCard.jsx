import { Link } from "react-router-dom";

const MovieCard = ({ movie }) => {
  return (
    <div className="bg-gradient-to-b from-gray-800 to-gray-900 rounded-2xl overflow-hidden border border-gray-700/50 hover:border-gray-600 hover:-translate-y-2 transition-all duration-300 flex flex-col">
      <div className="relative overflow-hidden">
        <img src={movie.image} alt={movie.title} className="w-full h-80 object-cover hover:scale-105 transition-transform duration-500" />
        <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-gray-900 to-transparent" />
        <div className="absolute top-3 right-3 bg-black/60 backdrop-blur-sm text-yellow-400 px-3 py-1 rounded-full text-sm font-bold">⭐ {movie.rating}</div>
      </div>

      <div className="p-5 flex flex-col flex-1 gap-4">
        <h2 className="text-white text-lg font-bold truncate">{movie.title}</h2>

        <Link
          to={`/movie/${movie.id}`}
          className="mt-auto block text-center bg-white/10 backdrop-blur-sm text-white py-2.5 rounded-xl font-semibold hover:bg-white/20 border border-white/10 transition"
        >
          View Details
        </Link>
      </div>
    </div>
  );
};

export default MovieCard;
