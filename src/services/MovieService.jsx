const BASE_URL = "https://api.themoviedb.org/3";
const TMDB_IMAGE_BASE = "https://image.tmdb.org/t/p";

const fetchFromTMDB = async (endpoint, params = {}) => {
    const token = import.meta.env.VITE_TMDB_ACCESS_TOKEN;

    if (!token) {
        throw new Error("TMDB Access Token is missing. Please set VITE_TMDB_ACCESS_TOKEN in .env");
    }

    const queryParams = new URLSearchParams(params);
    const queryString = queryParams.toString() ? `?${queryParams.toString()}` : "";
    const url = `${BASE_URL}${endpoint}${queryString}`;

    const response = await fetch(url, {
        headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
        },
    });

    if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.status_message || `TMDB API error: ${response.status}`);
    }

    return response.json();
};

export const getPopularMovies = async (page = 1) => {
    const data = await fetchFromTMDB("/movie/popular", { page });
    return data.results || [];
};

export const getTrendingMovies = async (timeWindow = "day") => {
    const data = await fetchFromTMDB(`/trending/movie/${timeWindow}`);
    return data.results || [];
};

export const getTopRatedMovies = async (page = 1) => {
    const data = await fetchFromTMDB("/movie/top_rated", { page });
    return data.results || [];
};

export const getUpcomingMovies = async (page = 1) => {
    const data = await fetchFromTMDB("/movie/upcoming", { page });
    return data.results || [];
};

export const getMovieDetails = async (movieId) => {
    return fetchFromTMDB(`/movie/${movieId}`);
};

export const getMovieCredits = async (movieId) => {
    const data = await fetchFromTMDB(`/movie/${movieId}/credits`);
    return data.cast || [];
};

export const getMovieVideos = async (movieId) => {
    const data = await fetchFromTMDB(`/movie/${movieId}/videos`);
    return data.results || [];
};

export const getSimilarMovies = async (movieId) => {
    const data = await fetchFromTMDB(`/movie/${movieId}/similar`);
    return data.results || [];
};

export const searchMovies = async (query, page = 1) => {
    if (!query?.trim()) return [];
    const data = await fetchFromTMDB("/search/movie", { query, page, include_adult: "false" });
    return data.results || [];
};

export const getGenres = async () => {
    const data = await fetchFromTMDB("/genre/movie/list");
    return data.genres || [];
};

export const getImageUrl = (path, size = "w500") => {
    if (!path) return null;
    return `${TMDB_IMAGE_BASE}/${size}${path}`;
};

export const getProxyImageUrl = (url) => {
    if (!url) return null;
    return `https://wsrv.nl/?url=${encodeURIComponent(url)}`;
};
