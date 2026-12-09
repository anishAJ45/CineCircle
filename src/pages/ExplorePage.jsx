import { useEffect, useState, useMemo } from "react";
import { Search, Filter, SlidersHorizontal, Sparkles, X } from "lucide-react";
import {
    getPopularMovies,
    getTopRatedMovies,
    getUpcomingMovies,
    searchMovies,
    getGenres,
} from "../services/MovieService";
import MovieCard from "../components/MovieCard";
import { GridSkeleton } from "../components/LoadingSkeleton";

const ExplorePage = () => {
    const [searchQuery, setSearchQuery] = useState("");
    const [debouncedQuery, setDebouncedQuery] = useState("");
    const [selectedGenre, setSelectedGenre] = useState(null); // id or null
    const [selectedYear, setSelectedYear] = useState("");
    const [sortBy, setSortBy] = useState("popularity"); // 'popularity' | 'rating' | 'release'

    const [movies, setMovies] = useState([]);
    const [genres, setGenres] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Debounce search input
    useEffect(() => {
        const timer = setTimeout(() => {
            setDebouncedQuery(searchQuery.trim());
        }, 350);
        return () => clearTimeout(timer);
    }, [searchQuery]);

    // Load genres once
    useEffect(() => {
        getGenres()
            .then(setGenres)
            .catch((err) => console.error("Failed to load genres:", err));
    }, []);

    // Fetch movies when query changes or initial load
    useEffect(() => {
        let isMounted = true;
        setLoading(true);
        setError("");

        const fetchTarget = async () => {
            try {
                let data = [];
                if (debouncedQuery) {
                    data = await searchMovies(debouncedQuery);
                } else if (sortBy === "rating") {
                    data = await getTopRatedMovies(1);
                } else if (sortBy === "release") {
                    data = await getUpcomingMovies(1);
                } else {
                    data = await getPopularMovies(1);
                }

                if (isMounted) {
                    setMovies(data);
                }
            } catch (err) {
                if (isMounted) {
                    setError(err.message || "Failed to load movies");
                }
            } finally {
                if (isMounted) {
                    setLoading(false);
                }
            }
        };

        fetchTarget();

        return () => {
            isMounted = false;
        };
    }, [debouncedQuery, sortBy]);

    // Filter by genre and year in memory
    const filteredMovies = useMemo(() => {
        return movies.filter((movie) => {
            // Genre filter
            if (selectedGenre) {
                const matchGenre = movie.genre_ids?.includes(selectedGenre);
                if (!matchGenre) return false;
            }

            // Year filter
            if (selectedYear) {
                const movieYear = movie.release_date?.slice(0, 4);
                if (movieYear !== selectedYear) return false;
            }

            return true;
        });
    }, [movies, selectedGenre, selectedYear]);

    // Available years for dropdown
    const yearsList = ["2026", "2025", "2024", "2023", "2022", "2021", "2020", "2019", "2010s", "2000s"];

    const hasActiveFilters = Boolean(selectedGenre || selectedYear || searchQuery);

    const resetFilters = () => {
        setSelectedGenre(null);
        setSelectedYear("");
        setSearchQuery("");
        setSortBy("popularity");
    };

    return (
        <div className="min-h-screen bg-[#090909] text-white px-6 md:px-12 py-10">
            {/* Header */}
            <div className="max-w-4xl mx-auto text-center space-y-3 mb-10">
                <span className="text-xs uppercase tracking-widest text-yellow-400 font-bold bg-yellow-400/10 border border-yellow-400/20 px-3 py-1 rounded-full">
                    Discover Movies
                </span>
                <h1 className="text-3xl md:text-5xl font-black text-white tracking-tight">
                    Explore CineCircle
                </h1>
                <p className="text-[#A3A3A3] text-sm md:text-base">
                    Search thousands of titles, filter by genre and year, or discover trending cinema.
                </p>
            </div>

            {/* Search Bar */}
            <div className="max-w-3xl mx-auto mb-8">
                <div className="relative flex items-center bg-[#141414] border border-white/10 focus-within:border-yellow-400/70 rounded-2xl p-2 transition-all shadow-xl shadow-black/50">
                    <Search className="w-5 h-5 text-gray-400 ml-3 shrink-0" />
                    <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search for movies by title..."
                        className="w-full bg-transparent border-none px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none text-base"
                    />
                    {searchQuery && (
                        <button
                            onClick={() => setSearchQuery("")}
                            className="p-1.5 mr-2 text-gray-400 hover:text-white rounded-full transition-colors cursor-pointer"
                        >
                            <X className="w-4 h-4" />
                        </button>
                    )}
                </div>
            </div>

            {/* Controls Bar: Sort, Year & Filters */}
            <div className="max-w-7xl mx-auto mb-8 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/5 pb-4">
                    {/* Genre Pills */}
                    <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1">
                        <button
                            onClick={() => setSelectedGenre(null)}
                            className={`px-4 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                                selectedGenre === null
                                    ? "bg-yellow-400 text-black shadow-md shadow-yellow-400/20"
                                    : "bg-[#181818] text-[#A3A3A3] hover:text-white border border-white/5"
                            }`}
                        >
                            All Genres
                        </button>

                        {genres.slice(0, 10).map((g) => (
                            <button
                                key={g.id}
                                onClick={() => setSelectedGenre(selectedGenre === g.id ? null : g.id)}
                                className={`px-4 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                                    selectedGenre === g.id
                                        ? "bg-yellow-400 text-black shadow-md shadow-yellow-400/20"
                                        : "bg-[#181818] text-[#A3A3A3] hover:text-white border border-white/5"
                                }}`}
                            >
                                {g.name}
                            </button>
                        ))}
                    </div>

                    {/* Secondary Filters: Sort & Year */}
                    <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
                        {/* Year Dropdown */}
                        <select
                            value={selectedYear}
                            onChange={(e) => setSelectedYear(e.target.value)}
                            className="bg-[#181818] border border-white/10 rounded-xl px-3 py-1.5 text-xs text-gray-300 focus:outline-none focus:border-yellow-400 cursor-pointer"
                        >
                            <option value="">All Years</option>
                            {yearsList.map((y) => (
                                <option key={y} value={y}>
                                    {y}
                                </option>
                            ))}
                        </select>

                        {/* Sort Dropdown */}
                        <select
                            value={sortBy}
                            onChange={(e) => setSortBy(e.target.value)}
                            disabled={Boolean(debouncedQuery)}
                            className="bg-[#181818] border border-white/10 rounded-xl px-3 py-1.5 text-xs text-gray-300 focus:outline-none focus:border-yellow-400 cursor-pointer disabled:opacity-50"
                        >
                            <option value="popularity">Most Popular</option>
                            <option value="rating">Highest Rated</option>
                            <option value="release">Newest Releases</option>
                        </select>

                        {hasActiveFilters && (
                            <button
                                onClick={resetFilters}
                                className="text-xs text-red-400 hover:text-red-300 underline cursor-pointer"
                            >
                                Reset
                            </button>
                        )}
                    </div>
                </div>

                {/* Results count label */}
                <div className="flex items-center justify-between text-xs text-[#A3A3A3]">
                    <span>
                        Showing <strong className="text-white">{filteredMovies.length}</strong> movies
                        {debouncedQuery && <> for &quot;{debouncedQuery}&quot;</>}
                    </span>
                </div>
            </div>

            {/* Movies Grid */}
            <div className="max-w-7xl mx-auto">
                {loading ? (
                    <GridSkeleton count={15} />
                ) : error ? (
                    <div className="py-20 text-center space-y-3 bg-[#141414] rounded-2xl border border-red-500/20 p-8">
                        <p className="text-red-400 font-semibold">{error}</p>
                        <button
                            onClick={() => window.location.reload()}
                            className="px-4 py-2 bg-yellow-400 text-black font-bold text-xs rounded-lg"
                        >
                            Retry
                        </button>
                    </div>
                ) : filteredMovies.length === 0 ? (
                    <div className="py-24 text-center space-y-4 bg-[#141414] rounded-2xl border border-white/5 p-8 max-w-lg mx-auto">
                        <span className="text-5xl">🔍</span>
                        <h3 className="text-xl font-bold text-white">No Movies Found</h3>
                        <p className="text-sm text-[#A3A3A3]">
                            We couldn&apos;t find any movies matching your current search and filters.
                        </p>
                        <button
                            onClick={resetFilters}
                            className="bg-yellow-400 text-black font-semibold text-xs px-5 py-2.5 rounded-full hover:bg-yellow-300 transition-colors cursor-pointer"
                        >
                            Clear All Filters
                        </button>
                    </div>
                ) : (
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6">
                        {filteredMovies.map((movie) => (
                            <MovieCard key={movie.id} movie={movie} />
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default ExplorePage;

