import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Play, Info, Star, Calendar, Bookmark, Check } from "lucide-react";
import { getMovieVideos } from "../services/MovieService";
import { useWatchlist } from "../context/WatchlistContext";
import TrailerModal from "./TrailerModal";
import { HeroSkeleton } from "./LoadingSkeleton";

const TMDB_BACKDROP_BASE = "https://image.tmdb.org/t/p/original";

const HeroSection = ({ movie, loading = false, genresList = [] }) => {
    const navigate = useNavigate();
    const { inWatchlist, toggleWatchlist, inWatched } = useWatchlist();

    const [isTrailerOpen, setIsTrailerOpen] = useState(false);
    const [trailerKey, setTrailerKey] = useState(null);
    const [loadingTrailer, setLoadingTrailer] = useState(false);

    // Fallback image step for backdrop (0: TMDB, 1: wsrv.nl proxy, 2: none)
    const [backdropStep, setBackdropStep] = useState(0);

    if (loading || !movie) {
        return <HeroSkeleton />;
    }

    const backdropPath = movie.backdrop_path || movie.poster_path;
    const originalBackdropUrl = backdropPath ? `${TMDB_BACKDROP_BASE}${backdropPath}` : null;
    const proxyBackdropUrl = originalBackdropUrl
        ? `https://wsrv.nl/?url=${encodeURIComponent(originalBackdropUrl)}`
        : null;

    const currentBackdropUrl = backdropStep === 0 ? originalBackdropUrl : backdropStep === 1 ? proxyBackdropUrl : null;

    const handleWatchTrailer = async () => {
        try {
            setLoadingTrailer(true);
            const videos = await getMovieVideos(movie.id);
            // Look for official trailer first, or any trailer/teaser
            const trailer =
                videos.find((v) => v.site === "YouTube" && v.type === "Trailer" && v.official) ||
                videos.find((v) => v.site === "YouTube" && v.type === "Trailer") ||
                videos.find((v) => v.site === "YouTube");

            if (trailer) {
                setTrailerKey(trailer.key);
            } else {
                setTrailerKey(null);
            }
            setIsTrailerOpen(true);
        } catch (err) {
            console.error("Failed to fetch trailer:", err);
            setTrailerKey(null);
            setIsTrailerOpen(true);
        } finally {
            setLoadingTrailer(false);
        }
    };

    // Find genre names if genre_ids are provided
    const movieGenres = (movie.genre_ids || [])
        .map((id) => genresList.find((g) => g.id === id)?.name)
        .filter(Boolean)
        .slice(0, 3);

    const isBookmarked = inWatchlist(movie.id);
    const isWatched = inWatched(movie.id);

    return (
        <div className="relative w-full h-[75vh] min-h-[550px] max-h-[800px] overflow-hidden bg-[#090909]">
            {/* Backdrop Image */}
            {currentBackdropUrl ? (
                <img
                    key={currentBackdropUrl}
                    src={currentBackdropUrl}
                    alt={movie.title}
                    onError={() => setBackdropStep((prev) => prev + 1)}
                    className="w-full h-full object-cover object-center animate-fadeIn"
                />
            ) : (
                <div className="w-full h-full bg-gradient-to-r from-yellow-950/20 via-[#181818] to-[#090909]" />
            )}

            {/* Cinematic Gradient Overlays */}
            {/* Bottom fade into page background #090909 */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#090909] via-[#090909]/70 to-transparent" />
            {/* Left fade for high text readability */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#090909] via-[#090909]/80 to-transparent md:w-3/4" />
            {/* Top fade behind the navbar */}
            <div className="absolute top-0 inset-x-0 h-32 bg-gradient-to-b from-[#090909]/90 to-transparent" />

            {/* Featured Content */}
            <div className="absolute bottom-12 md:bottom-16 left-6 md:left-14 max-w-2xl z-10 space-y-4">
                {/* Meta Badges */}
                <div className="flex flex-wrap items-center gap-2.5 text-xs font-semibold">
                    <span className="flex items-center gap-1 bg-yellow-400/20 text-yellow-400 border border-yellow-400/30 px-2.5 py-1 rounded-full backdrop-blur-md">
                        <Star className="w-3.5 h-3.5 fill-yellow-400" />
                        {movie.vote_average ? movie.vote_average.toFixed(1) : "N/A"} Rating
                    </span>

                    {movie.release_date && (
                        <span className="flex items-center gap-1 bg-white/10 text-white/90 border border-white/10 px-2.5 py-1 rounded-full backdrop-blur-md">
                            <Calendar className="w-3.5 h-3.5 text-gray-400" />
                            {movie.release_date.slice(0, 4)}
                        </span>
                    )}

                    {movieGenres.map((name) => (
                        <span
                            key={name}
                            className="bg-white/5 text-[#A3A3A3] border border-white/10 px-2.5 py-1 rounded-full backdrop-blur-md"
                        >
                            {name}
                        </span>
                    ))}
                </div>

                {/* Title */}
                <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-white tracking-tight leading-tight drop-shadow-md">
                    {movie.title}
                </h1>

                {/* Overview */}
                <p className="text-sm md:text-base text-gray-300 line-clamp-3 max-w-xl leading-relaxed drop-shadow">
                    {movie.overview}
                </p>

                {/* Actions */}
                <div className="flex flex-wrap items-center gap-3 pt-2">
                    <button
                        onClick={handleWatchTrailer}
                        disabled={loadingTrailer}
                        className="flex items-center gap-2 bg-yellow-400 hover:bg-yellow-300 text-black font-bold px-6 py-3 rounded-full transition-all duration-200 hover:scale-105 shadow-lg shadow-yellow-400/20 cursor-pointer disabled:opacity-75"
                    >
                        <Play className="w-4 h-4 fill-black" />
                        <span>{loadingTrailer ? "Loading..." : "Watch Trailer"}</span>
                    </button>

                    <button
                        onClick={() => navigate(`/movie/${movie.id}`)}
                        className="flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white font-semibold px-6 py-3 rounded-full border border-white/15 backdrop-blur-md transition-all duration-200 hover:scale-105 cursor-pointer"
                    >
                        <Info className="w-4 h-4 text-gray-300" />
                        <span>View Details</span>
                    </button>

                    <button
                        onClick={() => toggleWatchlist(movie)}
                        className={`p-3 rounded-full border backdrop-blur-md transition-all duration-200 hover:scale-105 cursor-pointer ${
                            isBookmarked
                                ? "bg-yellow-400 text-black border-yellow-400 shadow-md shadow-yellow-400/25"
                                : "bg-white/5 border-white/15 text-white hover:text-yellow-400 hover:border-yellow-400/50"
                        }`}
                        title={isBookmarked ? "Remove from Watchlist" : "Add to Watchlist"}
                        aria-label="Toggle Watchlist"
                    >
                        <Bookmark className={`w-5 h-5 ${isBookmarked ? "fill-black" : ""}`} />
                    </button>
                </div>
            </div>

            {/* Trailer Modal */}
            <TrailerModal
                isOpen={isTrailerOpen}
                onClose={() => setIsTrailerOpen(false)}
                videoKey={trailerKey}
                title={movie.title}
            />
        </div>
    );
};

export default HeroSection;

