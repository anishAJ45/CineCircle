import { Film, Heart } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => {
    return (
        <footer className="mt-20 border-t border-white/5 bg-[#0a0a0a] text-[#A3A3A3] text-sm">
            <div className="max-w-7xl mx-auto px-6 md:px-12 py-12 flex flex-col md:flex-row items-center justify-between gap-6">
                {/* Brand */}
                <div className="flex flex-col items-center md:items-start gap-1">
                    <Link to="/" className="flex items-center gap-2 text-white font-extrabold text-lg">
                        <Film className="w-5 h-5 text-yellow-400" />
                        <span>Cine<span className="text-yellow-400">Circle</span></span>
                    </Link>
                    <p className="text-xs text-[#A3A3A3]">
                        Your ultimate destination for discovering movies & connecting with cinema lovers.
                    </p>
                </div>

                {/* Nav Links */}
                <div className="flex items-center gap-6 text-xs font-medium">
                    <Link to="/" className="hover:text-yellow-400 transition-colors">Home</Link>
                    <Link to="/explore" className="hover:text-yellow-400 transition-colors">Explore</Link>
                    <Link to="/watchlist" className="hover:text-yellow-400 transition-colors">Watchlist</Link>
                </div>

                {/* TMDB Notice */}
                <div className="text-[11px] text-gray-500 text-center md:text-right max-w-xs">
                    This product uses the TMDB API but is not endorsed or certified by TMDB.
                </div>
            </div>

            <div className="border-t border-white/5 py-4 text-center text-xs text-gray-600 flex items-center justify-center gap-1">
                <span>© {new Date().getFullYear()} CineCircle. Crafted for cinema lovers.</span>
            </div>
        </footer>
    );
};

export default Footer;

