import { useState, useEffect } from "react";
import { MoviesContext } from "./MoviesContext";

const MoviesProvider = ({ children }) => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        const response = await fetch("http://localhost:3000/movies");
        const data = await response.json();

        setMovies(data);
        setLoading(false);
      } catch (error) {
        console.log("Error fetching movies:", error);
        setLoading(false);
      }
    };

    fetchMovies();
  }, []);

  return <MoviesContext.Provider value={{ movies, loading }}>{children}</MoviesContext.Provider>;
}

export default MoviesProvider;
