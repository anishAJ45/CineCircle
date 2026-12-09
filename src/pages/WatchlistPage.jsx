import { useState } from "react";
import { Link } from "react-router-dom";
import { Bookmark, Check, Compass, Trash2 } from "lucide-react";
import { useWatchlist } from "../context/WatchlistContext";
import MovieCard from "../components/MovieCard";

const WatchlistPage = () => {
    const { watchlist, watched } = useWatchlist();
    const [activeTab, setActiveTab] = useState("watchlist"); // 'watchlist' | 'watched'

    const currentList = activeTab === "watchlist" ? watchlist : watched;

    return (
        <div className="min-h-screen bg-[#090909] text-white px-6 md:px-12 py-10">
            {/* Header */}
            <div className="max-w-4xl mx-auto text-center space-y-3 mb-10">
                <span className="text-xs uppercase tracking-widest text-yellow-400 font-bold bg-yellow-400/10 border border-yellow-400/20 px-3 py-1 rounded-full">
                    Your Library
                </span>
                <h1 className="text-3xl md:text-5xl font-black text-white tracking-tight">
                    My CineCircle Collection
                </h1>
                <p className="text-[#A3A3A3] text-sm md:text-base">
                    Keep track of movies you want to watch and celebrate the ones you&apos;ve completed.
                </p>
            </div>

            {/* Tabs */}
            <div className="max-w-md mx-auto flex items-center justify-center p-1.5 bg-[#141414] border border-white/10 rounded-2xl mb-10">
                <button
                    onClick={() => setActiveTab("watchlist")}
                    className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-bold transition-all cursor-pointer ${
                        activeTab === "watchlist"
                            ? "bg-yellow-400 text-black shadow-md shadow-yellow-400/20"
                            : "text-[#A3A3A3] hover:text-white"
                    }`}
                >
                    <Bookmark className="w-4 h-4" />
                    <span>Want to Watch ({watchlist.length})</span>
                </button>

                <button
                    onClick={() => setActiveTab("watched")}
                    className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-bold transition-all cursor-pointer ${
                        activeTab === "watched"
                            ? "bg-emerald-500 text-white shadow-md shadow-emerald-500/20"
                            : "text-[#A3A3A3] hover:text-white"
                    }`}
                >
                    <Check className="w-4 h-4 stroke-[2.5]" />
                    <span>Watched ({watched.length})</span>
                </button>
            </div>

            {/* Content Grid or Empty State */}
            <div className="max-w-7xl mx-auto">
                {currentList.length === 0 ? (
                    <div className="py-24 text-center space-y-5 bg-[#141414] rounded-2xl border border-white/5 p-8 max-w-md mx-auto">
                        <span className="text-6xl">
                            {activeTab === "watchlist" ? "🍿" : "🏆"}
                        </span>
                        <div className="space-y-1">
                            <h3 className="text-xl font-bold text-white">
                                {activeTab === "watchlist"
                                    ? "Your Watchlist is Empty"
                                    : "No Watched Movies Yet"}
                            </h3>
                            <p className="text-sm text-[#A3A3A3]">
                                {activeTab === "watchlist"
                                    ? "Browse movies and tap the bookmark icon on any card to save it for later."
                                    : "Mark movies as watched from their details page to keep a diary of your cinema journey."}
                            </p>
                        </div>
                        <Link
                            to="/explore"
                            className="inline-flex items-center gap-2 bg-yellow-400 text-black font-bold text-sm px-6 py-3 rounded-full hover:bg-yellow-300 transition-colors shadow-lg shadow-yellow-400/20 cursor-pointer"
                        >
                            <Compass className="w-4 h-4" />
                            <span>Explore Movies</span>
                        </Link>
                    </div>
                ) : (
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6">
                        {currentList.map((movie) => (
                            <MovieCard key={movie.id} movie={movie} />
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default WatchlistPage;

