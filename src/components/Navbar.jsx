import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Film, Compass, Bookmark, Menu, X, Search, Sparkles, LogOut, User, MessageSquare } from "lucide-react";
import { useWatchlist } from "../context/WatchlistContext";

const Navbar = () => {
    const location = useLocation();
    const { watchlist } = useWatchlist();
    const [mobileOpen, setMobileOpen] = useState(false);

    const [user, setUser] = useState(() => {
        try {
            const saved = localStorage.getItem("cinecircle_user");
            return saved ? JSON.parse(saved) : null;
        } catch {
            return null;
        }
    });

    // Check user on route change and window storage
    useEffect(() => {
        try {
            const saved = localStorage.getItem("cinecircle_user");
            setUser(saved ? JSON.parse(saved) : null);
        } catch {
            setUser(null);
        }
    }, [location.pathname]);

    const handleSignOut = () => {
        localStorage.removeItem("cinecircle_user");
        localStorage.removeItem("cinecircle_token");
        setUser(null);
    };

    const navLinks = [
        { label: "Home", path: "/" },
        { label: "Explore", path: "/explore" },
        { label: "Watchlist", path: "/watchlist", count: watchlist.length },
        { label: "Chat", path: "/chat" },
    ];

    const isActive = (path) => {
        if (path === "/" && location.pathname !== "/") return false;
        return location.pathname.startsWith(path);
    };

    return (
        <header className="sticky top-0 z-40 w-full backdrop-blur-xl bg-[#090909]/80 border-b border-white/5 transition-colors">
            <div className="max-w-7xl mx-auto flex items-center justify-between px-6 md:px-12 py-4">
                {/* 1. Branding */}
                <Link to="/" className="flex items-center gap-2.5 group">
                    <div className="p-2 rounded-xl bg-gradient-to-tr from-yellow-500 to-yellow-300 text-black shadow-md shadow-yellow-400/20 group-hover:scale-105 transition-transform">
                        <Film className="w-5 h-5 fill-black stroke-black" />
                    </div>
                    <div className="flex flex-col">
                        <span className="font-extrabold text-xl tracking-tight text-white flex items-center gap-1">
                            Cine<span className="text-yellow-400">Circle</span>
                        </span>
                        <span className="text-[10px] text-[#A3A3A3] font-medium tracking-widest uppercase -mt-1">
                            Discover & Connect
                        </span>
                    </div>
                </Link>

                {/* 2. Centered Glass Navigation Pill (Desktop) */}
                <nav className="hidden md:flex items-center gap-1 border border-yellow-400/20 rounded-full px-4 py-1.5 bg-yellow-400/5 backdrop-blur-md shadow-inner shadow-yellow-400/5 font-medium text-sm">
                    {navLinks.map((link) => {
                        const active = isActive(link.path);
                        return (
                            <Link
                                key={link.path}
                                to={link.path}
                                className={`relative px-4 py-1.5 rounded-full transition-all duration-300 flex items-center gap-1.5 ${
                                    active
                                        ? "text-yellow-400 bg-yellow-400/10 font-semibold shadow-sm"
                                        : "text-[#A3A3A3] hover:text-white hover:bg-white/5"
                                }`}
                            >
                                <span>{link.label}</span>
                                {typeof link.count === "number" && link.count > 0 && (
                                    <span className="px-1.5 py-0.2 text-[11px] font-bold bg-yellow-400 text-black rounded-full leading-tight">
                                        {link.count}
                                    </span>
                                )}
                            </Link>
                        );
                    })}
                </nav>

                {/* 3. Right Actions: Search icon & Auth Buttons */}
                <div className="hidden md:flex items-center gap-3">
                    <Link
                        to="/explore"
                        className="p-2 text-[#A3A3A3] hover:text-yellow-400 hover:bg-white/5 rounded-full transition-colors cursor-pointer"
                        title="Search movies"
                        aria-label="Search movies"
                    >
                        <Search className="w-4 h-4" />
                    </Link>

                    {user ? (
                        <div className="flex items-center gap-2 bg-[#181818] border border-white/10 rounded-full pl-3 pr-1.5 py-1">
                            <span className="text-xs font-semibold text-white truncate max-w-[100px]">
                                {user.name}
                            </span>
                            <button
                                onClick={handleSignOut}
                                className="p-1.5 text-gray-400 hover:text-red-400 hover:bg-white/5 rounded-full transition-colors cursor-pointer"
                                title="Sign Out"
                            >
                                <LogOut className="w-3.5 h-3.5" />
                            </button>
                        </div>
                    ) : (
                        <div className="flex items-center gap-2.5">
                            <Link
                                to="/login"
                                className="text-white hover:text-yellow-400 font-semibold px-4 py-2 rounded-full border border-white/10 hover:border-yellow-400/40 hover:bg-white/5 transition-all duration-200 text-sm"
                            >
                                Sign In
                            </Link>

                            <Link
                                to="/register"
                                className="bg-yellow-400 hover:bg-yellow-300 text-black font-bold px-5 py-2 rounded-full transition-all duration-200 hover:scale-105 shadow-md shadow-yellow-400/20 text-sm"
                            >
                                Sign Up
                            </Link>
                        </div>
                    )}
                </div>

                {/* Mobile Hamburger Toggle */}
                <div className="flex md:hidden items-center gap-2">
                    <Link
                        to="/explore"
                        className="p-2 text-gray-300 hover:text-yellow-400"
                        aria-label="Search"
                    >
                        <Search className="w-5 h-5" />
                    </Link>

                    <button
                        onClick={() => setMobileOpen(!mobileOpen)}
                        className="p-2 text-white hover:text-yellow-400 cursor-pointer"
                        aria-label="Toggle navigation menu"
                    >
                        {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                    </button>
                </div>
            </div>

            {/* Mobile Drawer Menu */}
            {mobileOpen && (
                <div className="md:hidden border-t border-white/10 bg-[#090909]/95 backdrop-blur-2xl px-6 py-5 space-y-3 animate-fadeIn">
                    {navLinks.map((link) => {
                        const active = isActive(link.path);
                        return (
                            <Link
                                key={link.path}
                                to={link.path}
                                onClick={() => setMobileOpen(false)}
                                className={`flex items-center justify-between px-4 py-2.5 rounded-xl text-base font-semibold transition-colors ${
                                    active
                                        ? "text-yellow-400 bg-yellow-400/10 border border-yellow-400/20"
                                        : "text-gray-300 hover:text-white hover:bg-white/5"
                                }`}
                            >
                                <span>{link.label}</span>
                                {typeof link.count === "number" && link.count > 0 && (
                                    <span className="px-2 py-0.5 text-xs font-bold bg-yellow-400 text-black rounded-full">
                                        {link.count}
                                    </span>
                                )}
                            </Link>
                        );
                    })}

                    <div className="pt-3 border-t border-white/10">
                        {user ? (
                            <div className="flex items-center justify-between p-2 bg-[#181818] rounded-xl border border-white/10">
                                <span className="text-sm font-semibold text-white px-2">
                                    {user.name}
                                </span>
                                <button
                                    onClick={() => {
                                        handleSignOut();
                                        setMobileOpen(false);
                                    }}
                                    className="flex items-center gap-1.5 text-xs text-red-400 hover:text-red-300 py-1.5 px-3 rounded-lg border border-red-500/20"
                                >
                                    <LogOut className="w-3.5 h-3.5" />
                                    <span>Sign Out</span>
                                </button>
                            </div>
                        ) : (
                            <div className="flex flex-col gap-2.5">
                                <Link
                                    to="/login"
                                    onClick={() => setMobileOpen(false)}
                                    className="w-full text-center py-2.5 rounded-xl border border-white/15 text-white font-bold hover:text-yellow-400 hover:border-yellow-400/40 text-sm transition-colors"
                                >
                                    Sign In
                                </Link>
                                <Link
                                    to="/register"
                                    onClick={() => setMobileOpen(false)}
                                    className="w-full text-center py-2.5 rounded-xl bg-yellow-400 hover:bg-yellow-300 text-black font-bold text-sm transition-colors shadow-md shadow-yellow-400/20"
                                >
                                    Sign Up
                                </Link>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </header>
    );
};

export default Navbar;
