import { useEffect, useState } from "react";
import { Flame, Star, Clapperboard, Calendar, Sparkles } from "lucide-react";
import {
    getTrendingMovies,
    getPopularMovies,
    getTopRatedMovies,
    getUpcomingMovies,
    getGenres,
} from "../services/MovieService";
import HeroSection from "../components/HeroSection";
import MovieCarousel from "../components/MovieCarousel";
import MovieCard from "../components/MovieCard";
import { GridSkeleton } from "../components/LoadingSkeleton";
import { Link } from "react-router-dom";

const HomePage = () => {
    const [heroMovie, setHeroMovie] = useState(null);
    const [trending, setTrending] = useState([]);
    const [popular, setPopular] = useState([]);
    const [topRated, setTopRated] = useState([]);
    const [upcoming, setUpcoming] = useState([]);
    const [genres, setGenres] = useState([]);

    const [loadingHero, setLoadingHero] = useState(true);
    const [loadingTrending, setLoadingTrending] = useState(true);
    const [loadingPopular, setLoadingPopular] = useState(true);
    const [loadingTopRated, setLoadingTopRated] = useState(true);
    const [loadingUpcoming, setLoadingUpcoming] = useState(true);

    useEffect(() => {
        let isMounted = true;

        // 1. Fetch Genres
        getGenres()
            .then((data) => {
                if (isMounted) setGenres(data);
            })
            .catch(console.error);

        // 2. Fetch Trending (Sets Hero + Trending Carousel)
        getTrendingMovies("day")
            .then((data) => {
                if (isMounted) {
                    setTrending(data);
                    if (data.length > 0) {
                        setHeroMovie(data[0]);
                    }
                }
            })
            .catch(console.error)
            .finally(() => {
                if (isMounted) {
                    setLoadingHero(false);
                    setLoadingTrending(false);
                }
            });

        // 3. Fetch Popular
        getPopularMovies(1)
            .then((data) => {
                if (isMounted) setPopular(data.slice(0, 10));
            })
            .catch(console.error)
            .finally(() => {
                if (isMounted) setLoadingPopular(false);
            });

        // 4. Fetch Top Rated
        getTopRatedMovies(1)
            .then((data) => {
                if (isMounted) setTopRated(data);
            })
            .catch(console.error)
            .finally(() => {
                if (isMounted) setLoadingTopRated(false);
            });

        // 5. Fetch Upcoming
        getUpcomingMovies(1)
            .then((data) => {
                if (isMounted) setUpcoming(data);
            })
            .catch(console.error)
            .finally(() => {
                if (isMounted) setLoadingUpcoming(false);
            });

        return () => {
            isMounted = false;
        };
    }, []);

    return (
        <div className="min-h-screen bg-[#090909] text-white">
            {/* 1. Hero Section */}
            <HeroSection movie={heroMovie} loading={loadingHero} genresList={genres} />

            <div className="space-y-6 md:space-y-10 -mt-6 relative z-20">
                {/* 2. Trending Carousel */}
                <MovieCarousel
                    title="Trending Today"
                    subtitle="Most watched movies in the last 24 hours"
                    icon={Flame}
                    movies={trending}
                    loading={loadingTrending}
                />

                {/* 3. Popular Movies Grid */}
                <section className="px-6 md:px-12 py-6">
                    <div className="flex items-end justify-between mb-6">
                        <div>
                            <div className="flex items-center gap-2">
                                <Sparkles className="w-5 h-5 text-yellow-400" />
                                <h2 className="text-xl md:text-2xl font-bold text-white tracking-tight">
                                    Popular Movies
                                </h2>
                            </div>
                            <p className="text-xs md:text-sm text-[#A3A3A3] mt-0.5">
                                Current crowd favorites around the world
                            </p>
                        </div>

                        <Link
                            to="/explore"
                            className="text-xs md:text-sm font-semibold text-yellow-400 hover:text-yellow-300 transition-colors"
                        >
                            Explore All →
                        </Link>
                    </div>

                    {loadingPopular ? (
                        <GridSkeleton count={10} />
                    ) : (
                        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6">
                            {popular.map((movie) => (
                                <MovieCard key={movie.id} movie={movie} />
                            ))}
                        </div>
                    )}
                </section>

                {/* 4. Top Rated Movies Carousel */}
                <MovieCarousel
                    title="Top Rated Classics"
                    subtitle="Highest audience scores of all time"
                    icon={Star}
                    movies={topRated}
                    loading={loadingTopRated}
                />

                {/* 5. Upcoming Releases Carousel */}
                <MovieCarousel
                    title="Upcoming In Theatres"
                    subtitle="Upcoming cinema and streaming releases"
                    icon={Calendar}
                    movies={upcoming}
                    loading={loadingUpcoming}
                />
            </div>
        </div>
    );
};

export default HomePage;

