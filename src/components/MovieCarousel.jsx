import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import MovieCard from "./MovieCard";
import { CarouselSkeleton } from "./LoadingSkeleton";

const MovieCarousel = ({
    title,
    subtitle,
    movies = [],
    loading = false,
    viewAllLink,
    icon: Icon,
}) => {
    const scrollRef = useRef(null);

    const scroll = (direction) => {
        if (scrollRef.current) {
            const { current } = scrollRef;
            const scrollAmount = direction === "left" ? -current.clientWidth * 0.75 : current.clientWidth * 0.75;
            current.scrollBy({ left: scrollAmount, behavior: "smooth" });
        }
    };

    return (
        <section className="relative px-6 md:px-12 py-8 group/carousel">
            {/* Header */}
            <div className="flex items-end justify-between mb-5">
                <div>
                    <div className="flex items-center gap-2">
                        {Icon && <Icon className="w-5 h-5 text-yellow-400" />}
                        <h2 className="text-xl md:text-2xl font-bold text-white tracking-tight">
                            {title}
                        </h2>
                    </div>
                    {subtitle && <p className="text-xs md:text-sm text-[#A3A3A3] mt-0.5">{subtitle}</p>}
                </div>

                <div className="flex items-center gap-3">
                    {viewAllLink && (
                        <Link
                            to={viewAllLink}
                            className="text-xs md:text-sm font-semibold text-yellow-400 hover:text-yellow-300 transition-colors"
                        >
                            View All →
                        </Link>
                    )}

                    {/* Arrow Navigation */}
                    <div className="hidden sm:flex items-center gap-1.5">
                        <button
                            onClick={() => scroll("left")}
                            className="p-2 rounded-full bg-white/5 border border-white/10 hover:border-yellow-400/50 hover:bg-yellow-400/10 text-white hover:text-yellow-400 transition-colors cursor-pointer"
                            aria-label="Scroll left"
                        >
                            <ChevronLeft className="w-4 h-4" />
                        </button>
                        <button
                            onClick={() => scroll("right")}
                            className="p-2 rounded-full bg-white/5 border border-white/10 hover:border-yellow-400/50 hover:bg-yellow-400/10 text-white hover:text-yellow-400 transition-colors cursor-pointer"
                            aria-label="Scroll right"
                        >
                            <ChevronRight className="w-4 h-4" />
                        </button>
                    </div>
                </div>
            </div>

            {/* Carousel Content */}
            {loading ? (
                <CarouselSkeleton count={7} />
            ) : movies.length === 0 ? (
                <div className="py-12 text-center text-[#A3A3A3] bg-[#141414] rounded-xl border border-white/5">
                    No movies found.
                </div>
            ) : (
                <div
                    ref={scrollRef}
                    className="flex gap-4 md:gap-5 overflow-x-auto no-scrollbar scroll-smooth py-2"
                >
                    {movies.map((movie) => (
                        <div
                            key={movie.id}
                            className="w-[160px] sm:w-[185px] md:w-[210px] shrink-0"
                        >
                            <MovieCard movie={movie} />
                        </div>
                    ))}
                </div>
            )}
        </section>
    );
};

export default MovieCarousel;

