import { Star, ExternalLink } from "lucide-react";
import { useNavigate } from "react-router-dom";

const TMDB_IMAGE_BASE = "https://image.tmdb.org/t/p/w300";

/**
 * MovieMessageCard – renders a shared movie card inside a chat bubble.
 * Ready for real movie data from TMDB or backend.
 */
const MovieMessageCard = ({ movie, isSelf }) => {
    const navigate = useNavigate();
    const [imageOk, setImageOk] = useState(true);

    if (!movie) return null;

    const posterUrl = movie.poster_path
        ? `${TMDB_IMAGE_BASE}${movie.poster_path}`
        : null;

    return (
        <div
            className={`mt-1 w-56 rounded-xl overflow-hidden border transition-all duration-200 hover:scale-[1.02] cursor-pointer group ${
                isSelf
                    ? "border-purple-500/30 bg-[#1C1C26]"
                    : "border-[#2A2A35] bg-[#15151C]"
            }`}
            onClick={() => navigate(`/movie/${movie.id}`)}
            title={`View ${movie.title}`}
        >
            {/* Poster */}
            <div className="relative w-full h-32 bg-[#0B0B0F] overflow-hidden">
                {posterUrl && imageOk ? (
                    <img
                        src={posterUrl}
                        alt={movie.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        onError={() => setImageOk(false)}
                    />
                ) : (
                    <div className="w-full h-full flex items-center justify-center text-3xl bg-[#1C1C26]">
                        🎬
                    </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                <div className="absolute bottom-1.5 left-1.5 flex items-center gap-1 bg-black/70 backdrop-blur-sm px-1.5 py-0.5 rounded text-[10px] font-bold text-yellow-400">
                    <Star className="w-2.5 h-2.5 fill-yellow-400" />
                    {movie.vote_average?.toFixed(1) ?? "N/A"}
                </div>
            </div>

            {/* Info */}
            <div className="p-2.5">
                <p className="text-xs font-bold text-white line-clamp-1">{movie.title}</p>
                <p className="text-[10px] text-[#A1A1AA] mt-0.5">
                    {movie.release_date?.slice(0, 4) ?? ""}
                </p>
                <div className="mt-2 flex items-center gap-1 text-[10px] font-semibold text-purple-400 group-hover:text-purple-300 transition-colors">
                    <ExternalLink className="w-3 h-3" />
                    View Movie
                </div>
            </div>
        </div>
    );
};

// useState needs to be imported
import { useState } from "react";

export default MovieMessageCard;

