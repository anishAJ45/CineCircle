import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Star, Bookmark, Check } from "lucide-react";
import { useWatchlist } from "../context/WatchlistContext";

const TMDB_IMAGE_BASE = "https://image.tmdb.org/t/p/w500";

const MovieCard = ({ movie, onMovieClick }) => {
    const navigate = useNavigate();
    const { inWatchlist, toggleWatchlist, inWatched } = useWatchlist();

    // 0: original TMDB, 1: wsrv.nl proxy, 2: failed -> placeholder
    const [imageStep, setImageStep] = useState(0);

    if (!movie) return null;

    const hasPoster = Boolean(movie.poster_path);
    const originalUrl = hasPoster ? `${TMDB_IMAGE_BASE}${movie.poster_path}` : null;
    const proxyUrl = originalUrl
        ? `https://wsrv.nl/?url=${encodeURIComponent(originalUrl)}`
        : null;

    const currentSrc = imageStep === 0 ? originalUrl : imageStep === 1 ? proxyUrl : null;

    const handleImageError = () => {
        setImageStep((prev) => {
            if (prev === 0 && proxyUrl) return 1;
            return 2;
        });
    };

    const handleClick = () => {
        if (onMovieClick) {
            onMovieClick(movie);
        } else {
            navigate(`/movie/${movie.id}`);
        }
    };

    const isBookmarked = inWatchlist(movie.id);
    const isWatched = inWatched(movie.id);

    return (
        <div
            onClick={handleClick}
            className="group relative bg-[#181818] rounded-xl overflow-hidden border border-white/10 hover:border-yellow-400/60 transition-all duration-300 hover:scale-[1.03] hover:shadow-xl hover:shadow-yellow-400/5 cursor-pointer flex flex-col h-full"
        >
            {/* Poster container */}
            <div className="relative w-full aspect-[2/3] bg-[#141414] overflow-hidden">
                {hasPoster && imageStep < 2 && currentSrc ? (
                    <img
                        key={currentSrc}
                        src={currentSrc}
                        alt={movie.title || "Movie poster"}
                        onError={handleImageError}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center bg-[#1c1c1c] text-gray-500 p-4 text-center select-none">
                        <span className="text-4xl mb-2">🎬</span>
                        <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                            No Poster
                        </p>
                    </div>
                )}

                {/* Subtle gradient on poster */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                {/* Quick Watchlist Action Button */}
                <button
                    onClick={(e) => {
                        e.stopPropagation();
                        toggleWatchlist(movie);
                    }}
                    className={`absolute top-2.5 right-2.5 p-2 rounded-full backdrop-blur-md transition-all duration-200 cursor-pointer ${
                        isBookmarked
                            ? "bg-yellow-400 text-black shadow-md shadow-yellow-400/30 scale-100"
                            : "bg-black/60 text-white/80 hover:bg-black/90 hover:text-yellow-400 opacity-90 group-hover:opacity-100"
                    }`}
                    title={isBookmarked ? "Remove from Watchlist" : "Add to Watchlist"}
                    aria-label="Toggle Watchlist"
                >
                    <Bookmark className={`w-3.5 h-3.5 ${isBookmarked ? "fill-black" : ""}`} />
                </button>

                {/* Watched Badge (if marked) */}
                {isWatched && (
                    <span className="absolute top-2.5 left-2.5 flex items-center gap-1 bg-emerald-500/90 text-white text-[10px] font-bold px-2 py-0.5 rounded-full backdrop-blur-sm shadow">
                        <Check className="w-3 h-3 stroke-[3]" /> Watched
                    </span>
                )}

                {/* Rating Badge */}
                <div className="absolute bottom-2.5 left-2.5 flex items-center gap-1 bg-black/70 backdrop-blur-md px-2 py-0.5 rounded-md border border-white/10 text-xs font-semibold text-yellow-400">
                    <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                    <span>{movie.vote_average ? movie.vote_average.toFixed(1) : "N/A"}</span>
                </div>
            </div>

            {/* Movie Info */}
            <div className="p-3.5 flex flex-col flex-1 justify-between gap-1">
                <h3
                    className="text-sm font-bold text-white group-hover:text-yellow-400 transition-colors line-clamp-1"
                    title={movie.title}
                >
                    {movie.title}
                </h3>

                <div className="flex items-center justify-between text-xs text-[#A3A3A3] mt-1">
                    <span>{movie.release_date?.slice(0, 4) || "N/A"}</span>
                    <span className="text-[11px] font-medium text-yellow-400/80 group-hover:text-yellow-400 transition-colors">
                        View Details →
                    </span>
                </div>
            </div>
        </div>
    );
};

export default MovieCard;
