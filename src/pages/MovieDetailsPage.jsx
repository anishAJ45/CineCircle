import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
    getMovieDetails,
    getMovieCredits,
    getMovieVideos,
    getSimilarMovies,
    getImageUrl,
} from "../services/MovieService";
import { useWatchlist } from "../context/WatchlistContext";
import MovieCarousel from "../components/MovieCarousel";
import TrailerModal from "../components/TrailerModal";
import {
    Star,
    Calendar,
    Clock,
    Play,
    Bookmark,
    Check,
    ArrowLeft,
    Sparkles,
    User,
    Globe,
} from "lucide-react";

const TMDB_BACKDROP_BASE = "https://image.tmdb.org/t/p/original";
const TMDB_POSTER_BASE = "https://image.tmdb.org/t/p/w500";
const TMDB_PROFILE_BASE = "https://image.tmdb.org/t/p/w185";

const MovieDetailsPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { inWatchlist, toggleWatchlist, inWatched, toggleWatched } = useWatchlist();

    const [movie, setMovie] = useState(null);
    const [credits, setCredits] = useState([]);
    const [videos, setVideos] = useState([]);
    const [similar, setSimilar] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [trailerKey, setTrailerKey] = useState(null);
    const [isTrailerOpen, setIsTrailerOpen] = useState(false);

    // Fallback image steps
    const [backdropStep, setBackdropStep] = useState(0);
    const [posterStep, setPosterStep] = useState(0);

    useEffect(() => {
        let isMounted = true;
        setLoading(true);
        setError("");
        window.scrollTo({ top: 0, behavior: "smooth" });

        Promise.all([
            getMovieDetails(id),
            getMovieCredits(id).catch(() => []),
            getMovieVideos(id).catch(() => []),
            getSimilarMovies(id).catch(() => []),
        ])
            .then(([movieData, castData, videoData, similarData]) => {
                if (isMounted) {
                    setMovie(movieData);
                    setCredits(castData);
                    setVideos(videoData);
                    setSimilar(similarData);

                    // Pick main trailer
                    const trailer =
                        videoData.find((v) => v.site === "YouTube" && v.type === "Trailer" && v.official) ||
                        videoData.find((v) => v.site === "YouTube" && v.type === "Trailer") ||
                        videoData.find((v) => v.site === "YouTube");

                    if (trailer) setTrailerKey(trailer.key);
                }
            })
            .catch((err) => {
                if (isMounted) {
                    setError(err.message || "Failed to load movie details");
                }
            })
            .finally(() => {
                if (isMounted) setLoading(false);
            });

        return () => {
            isMounted = false;
        };
    }, [id]);

    if (loading) {
        return (
            <div className="min-h-screen bg-[#090909] text-white flex items-center justify-center">
                <div className="text-center space-y-3">
                    <div className="w-12 h-12 border-4 border-yellow-400 border-t-transparent rounded-full animate-spin mx-auto" />
                    <p className="text-sm font-semibold text-gray-400">Loading movie details...</p>
                </div>
            </div>
        );
    }

    if (error || !movie) {
        return (
            <div className="min-h-screen bg-[#090909] text-white flex flex-col items-center justify-center p-6 text-center space-y-4">
                <span className="text-6xl">⚠️</span>
                <h2 className="text-2xl font-bold">Failed to Load Movie</h2>
                <p className="text-[#A3A3A3] max-w-md">{error || "Movie not found"}</p>
                <button
                    onClick={() => navigate(-1)}
                    className="flex items-center gap-2 bg-yellow-400 text-black font-bold px-6 py-2.5 rounded-full hover:bg-yellow-300 transition-colors cursor-pointer"
                >
                    <ArrowLeft className="w-4 h-4" /> Go Back
                </button>
            </div>
        );
    }

    // Format runtime: e.g. 152 -> 2h 32m
    const formatRuntime = (mins) => {
        if (!mins) return "N/A";
        const h = Math.floor(mins / 60);
        const m = mins % 60;
        return `${h}h ${m}m`;
    };

    // Backdrop URLs
    const originalBackdrop = movie.backdrop_path ? `${TMDB_BACKDROP_BASE}${movie.backdrop_path}` : null;
    const proxyBackdrop = originalBackdrop ? `https://wsrv.nl/?url=${encodeURIComponent(originalBackdrop)}` : null;
    const currentBackdrop = backdropStep === 0 ? originalBackdrop : backdropStep === 1 ? proxyBackdrop : null;

    // Poster URLs
    const originalPoster = movie.poster_path ? `${TMDB_POSTER_BASE}${movie.poster_path}` : null;
    const proxyPoster = originalPoster ? `https://wsrv.nl/?url=${encodeURIComponent(originalPoster)}` : null;
    const currentPoster = posterStep === 0 ? originalPoster : posterStep === 1 ? proxyPoster : null;

    const isBookmarked = inWatchlist(movie.id);
    const isWatched = inWatched(movie.id);

    return (
        <div className="min-h-screen bg-[#090909] text-white">
            {/* Top Backdrop Banner */}
            <div className="relative w-full h-[55vh] min-h-[400px] max-h-[600px] overflow-hidden bg-black">
                {currentBackdrop ? (
                    <img
                        src={currentBackdrop}
                        alt={movie.title}
                        onError={() => setBackdropStep((prev) => prev + 1)}
                        className="w-full h-full object-cover object-top opacity-50 animate-fadeIn"
                    />
                ) : (
                    <div className="w-full h-full bg-gradient-to-t from-[#090909] to-neutral-900" />
                )}

                {/* Overlays */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#090909] via-[#090909]/60 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-r from-[#090909] via-transparent to-[#090909]" />

                {/* Back button */}
                <button
                    onClick={() => navigate(-1)}
                    className="absolute top-6 left-6 md:left-12 z-20 flex items-center gap-2 bg-black/60 hover:bg-black/80 text-white font-medium px-4 py-2 rounded-full border border-white/10 backdrop-blur-md transition-colors cursor-pointer text-sm"
                >
                    <ArrowLeft className="w-4 h-4" /> Back
                </button>
            </div>

            {/* Main Movie Content */}
            <div className="max-w-7xl mx-auto px-6 md:px-12 -mt-44 relative z-10">
                <div className="flex flex-col md:flex-row gap-8 lg:gap-12 items-start">
                    {/* Left: Poster */}
                    <div className="w-48 sm:w-60 md:w-72 lg:w-80 shrink-0 mx-auto md:mx-0 rounded-2xl overflow-hidden shadow-2xl shadow-black border border-white/15 bg-[#141414] aspect-[2/3]">
                        {currentPoster ? (
                            <img
                                src={currentPoster}
                                alt={movie.title}
                                onError={() => setPosterStep((prev) => prev + 1)}
                                className="w-full h-full object-cover"
                            />
                        ) : (
                            <div className="w-full h-full flex flex-col items-center justify-center bg-[#181818] text-gray-500 p-4 text-center">
                                <span className="text-5xl mb-2">🎬</span>
                                <p className="text-xs uppercase font-bold text-gray-400">No Poster</p>
                            </div>
                        )}
                    </div>

                    {/* Right: Info */}
                    <div className="flex-1 space-y-6">
                        {/* Title & Tagline */}
                        <div>
                            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight">
                                {movie.title}
                            </h1>
                            {movie.tagline && (
                                <p className="text-yellow-400 font-medium italic text-sm md:text-base mt-1">
                                    &ldquo;{movie.tagline}&rdquo;
                                </p>
                            )}
                        </div>

                        {/* Badges / Metrics */}
                        <div className="flex flex-wrap items-center gap-3 text-xs md:text-sm font-semibold">
                            {/* Rating */}
                            <div className="flex items-center gap-1.5 bg-yellow-400/20 text-yellow-400 border border-yellow-400/30 px-3 py-1 rounded-full backdrop-blur-sm">
                                <Star className="w-4 h-4 fill-yellow-400" />
                                <span>{movie.vote_average ? movie.vote_average.toFixed(1) : "N/A"}</span>
                                <span className="text-[11px] text-yellow-400/70">
                                    ({movie.vote_count?.toLocaleString()} votes)
                                </span>
                            </div>

                            {/* Release Date */}
                            {movie.release_date && (
                                <div className="flex items-center gap-1.5 bg-white/10 text-white/90 border border-white/10 px-3 py-1 rounded-full">
                                    <Calendar className="w-4 h-4 text-gray-400" />
                                    <span>{movie.release_date}</span>
                                </div>
                            )}

                            {/* Runtime */}
                            {movie.runtime > 0 && (
                                <div className="flex items-center gap-1.5 bg-white/10 text-white/90 border border-white/10 px-3 py-1 rounded-full">
                                    <Clock className="w-4 h-4 text-gray-400" />
                                    <span>{formatRuntime(movie.runtime)}</span>
                                </div>
                            )}

                            {/* Status */}
                            {movie.status && (
                                <span className="bg-white/5 text-[#A3A3A3] border border-white/10 px-3 py-1 rounded-full text-xs">
                                    {movie.status}
                                </span>
                            )}
                        </div>

                        {/* Genres */}
                        {movie.genres?.length > 0 && (
                            <div className="flex flex-wrap gap-2">
                                {movie.genres.map((g) => (
                                    <span
                                        key={g.id}
                                        className="bg-yellow-400/10 text-yellow-400 border border-yellow-400/20 text-xs font-semibold px-3 py-1 rounded-lg"
                                    >
                                        {g.name}
                                    </span>
                                ))}
                            </div>
                        )}

                        {/* Action Buttons */}
                        <div className="flex flex-wrap items-center gap-3 pt-2">
                            {/* Watch Trailer Button */}
                            <button
                                onClick={() => setIsTrailerOpen(true)}
                                className="flex items-center gap-2 bg-yellow-400 hover:bg-yellow-300 text-black font-bold px-6 py-3 rounded-full transition-all duration-200 hover:scale-105 shadow-lg shadow-yellow-400/25 cursor-pointer text-sm"
                            >
                                <Play className="w-4 h-4 fill-black" />
                                <span>Watch Trailer</span>
                            </button>

                            {/* Add to Watchlist */}
                            <button
                                onClick={() => toggleWatchlist(movie)}
                                className={`flex items-center gap-2 font-semibold px-5 py-3 rounded-full border transition-all duration-200 hover:scale-105 cursor-pointer text-sm ${
                                    isBookmarked
                                        ? "bg-yellow-400 text-black border-yellow-400 shadow-md shadow-yellow-400/20"
                                        : "bg-white/10 border-white/15 text-white hover:text-yellow-400 hover:border-yellow-400/50"
                                }`}
                            >
                                <Bookmark className={`w-4 h-4 ${isBookmarked ? "fill-black" : ""}`} />
                                <span>{isBookmarked ? "In Watchlist" : "Add to Watchlist"}</span>
                            </button>

                            {/* Mark as Watched */}
                            <button
                                onClick={() => toggleWatched(movie)}
                                className={`flex items-center gap-2 font-semibold px-5 py-3 rounded-full border transition-all duration-200 hover:scale-105 cursor-pointer text-sm ${
                                    isWatched
                                        ? "bg-emerald-500 text-white border-emerald-500 shadow-md shadow-emerald-500/20"
                                        : "bg-white/10 border-white/15 text-white hover:text-emerald-400 hover:border-emerald-400/50"
                                }`}
                            >
                                <Check className="w-4 h-4 stroke-[2.5]" />
                                <span>{isWatched ? "Watched" : "Mark as Watched"}</span>
                            </button>
                        </div>

                        {/* Overview */}
                        <div className="space-y-2 pt-3 border-t border-white/10">
                            <h3 className="text-lg font-bold text-white">Overview</h3>
                            <p className="text-sm md:text-base text-gray-300 leading-relaxed max-w-3xl">
                                {movie.overview || "No overview available for this title."}
                            </p>
                        </div>
                    </div>
                </div>

                {/* Top Billed Cast */}
                {credits.length > 0 && (
                    <section className="mt-16 pt-8 border-t border-white/10">
                        <div className="flex items-center gap-2 mb-6">
                            <User className="w-5 h-5 text-yellow-400" />
                            <h2 className="text-2xl font-bold text-white">Top Billed Cast</h2>
                        </div>

                        <div className="flex gap-4 overflow-x-auto no-scrollbar py-2">
                            {credits.slice(0, 12).map((actor) => {
                                const profileUrl = actor.profile_path
                                    ? `${TMDB_PROFILE_BASE}${actor.profile_path}`
                                    : null;
                                return (
                                    <div
                                        key={actor.id}
                                        className="w-32 sm:w-36 shrink-0 bg-[#141414] rounded-xl overflow-hidden border border-white/5 flex flex-col"
                                    >
                                        <div className="w-full aspect-[2/3] bg-[#1c1c1c] overflow-hidden">
                                            {profileUrl ? (
                                                <img
                                                    src={profileUrl}
                                                    alt={actor.name}
                                                    onError={(e) => {
                                                        e.target.src = `https://wsrv.nl/?url=${encodeURIComponent(profileUrl)}`;
                                                    }}
                                                    className="w-full h-full object-cover"
                                                />
                                            ) : (
                                                <div className="w-full h-full flex items-center justify-center text-gray-500 text-xs">
                                                    No Photo
                                                </div>
                                            )}
                                        </div>
                                        <div className="p-2.5 flex-1 flex flex-col justify-between">
                                            <p className="text-xs font-bold text-white line-clamp-1">{actor.name}</p>
                                            <p className="text-[11px] text-[#A3A3A3] line-clamp-1">{actor.character}</p>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </section>
                )}

                {/* Similar Movies */}
                {similar.length > 0 && (
                    <div className="mt-12 -mx-6 md:-mx-12">
                        <MovieCarousel
                            title="More Like This"
                            subtitle="Recommended based on this movie"
                            icon={Sparkles}
                            movies={similar}
                        />
                    </div>
                )}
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

export default MovieDetailsPage;

