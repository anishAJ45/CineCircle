
import { useEffect, useState } from "react";
import MovieCard from "./MovieCard";
import { getPopularMovies } from "../services/MovieService";

const MovieSection = () => {

    const [movies, setMovies] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {

        const fetchMovies = async () => {
            try {
                const data = await getPopularMovies();
                setMovies(data || []);
            } catch (err) {
                console.error(err);
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchMovies();

    }, []);

    if (loading) {
        return <p className="text-center text-yellow-400 mt-10">
            Loading movies...
        </p>;
    }

    if (error) {
        return <p className="text-center text-red-400 mt-10">
            {error}
        </p>;
    }

    return (
        <section id="movies" className="px-10 py-12">

            <h1 className="text-3xl font-bold text-yellow-400 mb-8">
                Popular Movies
            </h1>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6">

                {movies.map((movie) => (
                    <MovieCard key={movie.id} movie={movie} />
                ))}

            </div>

        </section>
    );
};

export default MovieSection;
