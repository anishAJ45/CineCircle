import { createContext, useContext, useState, useEffect } from "react";
import { useToast } from "./ToastContext";

const WatchlistContext = createContext();

export const WatchlistProvider = ({ children }) => {
    const { showToast } = useToast();

    const [watchlist, setWatchlist] = useState(() => {
        try {
            const saved = localStorage.getItem("cinecircle_watchlist");
            return saved ? JSON.parse(saved) : [];
        } catch {
            return [];
        }
    });

    const [watched, setWatched] = useState(() => {
        try {
            const saved = localStorage.getItem("cinecircle_watched");
            return saved ? JSON.parse(saved) : [];
        } catch {
            return [];
        }
    });

    useEffect(() => {
        try {
            localStorage.setItem("cinecircle_watchlist", JSON.stringify(watchlist));
        } catch (e) {
            console.error("Failed to save watchlist to localStorage:", e);
        }
    }, [watchlist]);

    useEffect(() => {
        try {
            localStorage.setItem("cinecircle_watched", JSON.stringify(watched));
        } catch (e) {
            console.error("Failed to save watched list to localStorage:", e);
        }
    }, [watched]);

    const toggleWatchlist = (movie) => {
        if (!movie?.id) return;
        setWatchlist((prev) => {
            const exists = prev.some((m) => m.id === movie.id);
            if (exists) {
                showToast?.(`Removed "${movie.title}" from Watchlist`, "info");
                return prev.filter((m) => m.id !== movie.id);
            }
            showToast?.(`Added "${movie.title}" to Watchlist!`);
            return [
                {
                    id: movie.id,
                    title: movie.title,
                    poster_path: movie.poster_path,
                    backdrop_path: movie.backdrop_path,
                    vote_average: movie.vote_average,
                    release_date: movie.release_date,
                    overview: movie.overview,
                },
                ...prev,
            ];
        });
    };

    const toggleWatched = (movie) => {
        if (!movie?.id) return;
        setWatched((prev) => {
            const exists = prev.some((m) => m.id === movie.id);
            if (exists) {
                showToast?.(`Removed "${movie.title}" from Watched list`, "info");
                return prev.filter((m) => m.id !== movie.id);
            }
            showToast?.(`Marked "${movie.title}" as Watched! 🏆`);
            return [
                {
                    id: movie.id,
                    title: movie.title,
                    poster_path: movie.poster_path,
                    backdrop_path: movie.backdrop_path,
                    vote_average: movie.vote_average,
                    release_date: movie.release_date,
                    overview: movie.overview,
                },
                ...prev,
            ];
        });
    };

    const inWatchlist = (id) => watchlist.some((m) => m.id === id);
    const inWatched = (id) => watched.some((m) => m.id === id);

    return (
        <WatchlistContext.Provider
            value={{
                watchlist,
                watched,
                toggleWatchlist,
                toggleWatched,
                inWatchlist,
                inWatched,
            }}
        >
            {children}
        </WatchlistContext.Provider>
    );
};

export const useWatchlist = () => {
    const context = useContext(WatchlistContext);
    if (!context) {
        throw new Error("useWatchlist must be used within a WatchlistProvider");
    }
    return context;
};
