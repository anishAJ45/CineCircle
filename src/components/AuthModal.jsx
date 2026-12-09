import { useState, useEffect } from "react";
import { X, Film, Sparkles, UserCheck } from "lucide-react";
import { useToast } from "../context/ToastContext";

const AuthModal = ({ isOpen, onClose, onLoginSuccess }) => {
    const { showToast } = useToast();
    const [isSignUp, setIsSignUp] = useState(false);
    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key === "Escape") onClose();
        };
        if (isOpen) {
            window.addEventListener("keydown", handleKeyDown);
        }
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [isOpen, onClose]);

    if (!isOpen) return null;

    const handleSubmit = (e) => {
        e.preventDefault();
        const finalName = username.trim() || email.split("@")[0] || "CinemaLover";
        const userObj = {
            name: finalName,
            email: email || "user@cinecircle.app",
            avatar: "🎬",
            joined: new Date().getFullYear(),
        };

        localStorage.setItem("cinecircle_user", JSON.stringify(userObj));
        showToast(`Welcome to CineCircle, ${finalName}!`);
        onLoginSuccess?.(userObj);
        onClose();
    };

    const handleGuestLogin = () => {
        const guestUser = {
            name: "Guest Critic",
            email: "guest@cinecircle.app",
            avatar: "🍿",
            joined: 2026,
        };
        localStorage.setItem("cinecircle_user", JSON.stringify(guestUser));
        showToast("Logged in as Guest Critic!");
        onLoginSuccess?.(guestUser);
        onClose();
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
            <div
                className="relative w-full max-w-md bg-[#141414] rounded-2xl overflow-hidden border border-white/10 shadow-2xl p-6 sm:p-8"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Close Button */}
                <button
                    onClick={onClose}
                    className="absolute top-5 right-5 p-1.5 text-gray-400 hover:text-white rounded-full hover:bg-white/10 transition-colors cursor-pointer"
                >
                    <X className="w-5 h-5" />
                </button>

                {/* Header */}
                <div className="text-center space-y-2 mb-6">
                    <div className="inline-flex p-3 rounded-2xl bg-yellow-400/10 border border-yellow-400/20 text-yellow-400 mb-1">
                        <Film className="w-6 h-6" />
                    </div>
                    <h3 className="text-2xl font-black text-white">
                        {isSignUp ? "Join CineCircle" : "Welcome Back"}
                    </h3>
                    <p className="text-xs text-[#A3A3A3]">
                        {isSignUp
                            ? "Create an account to save watchlists, rate films, and connect with movie buffs."
                            : "Sign in to access your personal cinema library and reviews."}
                    </p>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="space-y-4">
                    {isSignUp && (
                        <div>
                            <label className="block text-xs font-semibold text-gray-300 mb-1">
                                Username
                            </label>
                            <input
                                type="text"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                placeholder="e.g. NolanFan99"
                                required={isSignUp}
                                className="w-full bg-[#1e1e1e] border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-yellow-400 placeholder-gray-500"
                            />
                        </div>
                    )}

                    <div>
                        <label className="block text-xs font-semibold text-gray-300 mb-1">
                            Email address
                        </label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="you@domain.com"
                            required
                            className="w-full bg-[#1e1e1e] border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-yellow-400 placeholder-gray-500"
                        />
                    </div>

                    <div>
                        <label className="block text-xs font-semibold text-gray-300 mb-1">
                            Password
                        </label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="••••••••"
                            required
                            className="w-full bg-[#1e1e1e] border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-yellow-400 placeholder-gray-500"
                        />
                    </div>

                    <button
                        type="submit"
                        className="w-full bg-yellow-400 hover:bg-yellow-300 text-black font-bold py-3 rounded-xl transition-all duration-200 shadow-lg shadow-yellow-400/20 cursor-pointer text-sm font-semibold"
                    >
                        {isSignUp ? "Create CineCircle Account" : "Sign In"}
                    </button>
                </form>

                {/* Quick Guest Continue */}
                <div className="mt-4 pt-4 border-t border-white/10 space-y-3">
                    <button
                        type="button"
                        onClick={handleGuestLogin}
                        className="w-full flex items-center justify-center gap-2 bg-white/5 hover:bg-white/10 text-white font-medium py-2.5 rounded-xl border border-white/10 transition-colors text-xs cursor-pointer"
                    >
                        <UserCheck className="w-4 h-4 text-yellow-400" />
                        <span>Continue as Guest Critic</span>
                    </button>

                    <div className="text-center">
                        <button
                            type="button"
                            onClick={() => setIsSignUp(!isSignUp)}
                            className="text-xs text-[#A3A3A3] hover:text-yellow-400 transition-colors cursor-pointer"
                        >
                            {isSignUp
                                ? "Already have an account? Sign In"
                                : "Don't have an account? Join CineCircle"}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AuthModal;

