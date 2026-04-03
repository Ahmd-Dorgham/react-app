import { useContext } from "react";
import { MoviesContext } from "../contexts/MoviesContext";
import MovieCard from "../components/MovieCard";

const HomePage = () => {
  const { movies, loading } = useContext(MoviesContext);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-96">
        <p className="text-white text-2xl animate-pulse">Loading movies... 🎬</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold text-white mb-10 text-center">🍿 Popular Movies</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {movies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </div>
  );
};

export default HomePage;
