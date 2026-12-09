import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff, ArrowLeft } from "lucide-react";
import AuthIllustration from "../components/AuthIllustration";
import { useToast } from "../context/ToastContext";
import { loginUser } from "../services/AuthService";

const LoginPage = () => {
    const navigate = useNavigate();
    const { showToast } = useToast();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [rememberMe, setRememberMe] = useState(true);
    const [loading, setLoading] = useState(false);
    const [googleLoading, setGoogleLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            const data = await loginUser({ email, password });

            // Store JWT token and user info in localStorage
            localStorage.setItem("cinecircle_token", data.token);
            localStorage.setItem(
                "cinecircle_user",
                JSON.stringify({
                    id: data.user.id,
                    name: data.user.username,
                    email: data.user.email,
                    avatar: "🎬",
                    joined: new Date(data.user.createdAt).getFullYear() || 2026,
                })
            );

            showToast(`Holla! Welcome back, ${data.user.username}! 🍿`);
            navigate("/");
        } catch (error) {
            const msg = error.message || "Login failed.";
            if (msg.toLowerCase().includes("invalid") || msg.toLowerCase().includes("401")) {
                showToast("Invalid email or password. Please try again.", "error");
            } else if (msg.toLowerCase().includes("unable to connect") || msg.toLowerCase().includes("fetch")) {
                showToast("Cannot connect to CineCircle backend. Is the server running?", "error");
            } else {
                showToast(msg, "error");
            }
        } finally {
            setLoading(false);
        }
    };

    const handleGoogleSignIn = () => {
        showToast("Google OAuth coming soon! Please use email & password for now.", "error");
    };

    return (
        <div className="min-h-screen bg-[#090909] text-white flex items-center justify-center p-4 sm:p-6 md:p-10 selection:bg-yellow-400 selection:text-black">
            {/* Main Split Card Container */}
            <div className="relative w-full max-w-5xl bg-[#141414] rounded-[2rem] sm:rounded-[2.5rem] border border-white/10 shadow-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-2">

                {/* Back to Home button */}
                <Link
                    to="/"
                    className="absolute top-5 left-5 z-20 flex items-center gap-1.5 text-xs text-gray-400 hover:text-yellow-400 bg-white/5 hover:bg-white/10 px-3 py-1.5 rounded-full transition-colors"
                >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>Home</span>
                </Link>

                {/* Left Side: Form Panel */}
                <div className="p-8 sm:p-12 lg:p-14 flex flex-col justify-between pt-14 sm:pt-16">
                    <div>
                        {/* Title: Matching "Holla, Welcome Back" */}
                        <div className="space-y-1 mb-8">
                            <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight leading-tight">
                                Holla,
                                <br />
                                <span className="text-white">Welcome Back</span>
                            </h1>
                            <p className="text-xs sm:text-sm text-[#A3A3A3] pt-1">
                                Hey, welcome back to your special place
                            </p>
                        </div>

                        {/* Login Form */}
                        <form onSubmit={handleSubmit} className="space-y-4 max-w-md">
                            {/* Email Input */}
                            <div className="space-y-1.5">
                                <label className="block text-xs font-semibold text-gray-400">
                                    Email
                                </label>
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="stanley@gmail.com"
                                    required
                                    className="w-full bg-[#1c1c1e] border border-white/10 focus:border-yellow-400/80 rounded-xl px-4 py-3 text-sm text-white focus:outline-none transition-colors placeholder:text-gray-500"
                                />
                            </div>

                            {/* Password Input */}
                            <div className="space-y-1.5">
                                <label className="block text-xs font-semibold text-gray-400">
                                    Password
                                </label>
                                <div className="relative flex items-center">
                                    <input
                                        type={showPassword ? "text" : "password"}
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        placeholder="••••••••••••"
                                        required
                                        className="w-full bg-[#1c1c1e] border border-white/10 focus:border-yellow-400/80 rounded-xl px-4 py-3 text-sm text-white focus:outline-none transition-colors placeholder:text-gray-500 pr-11"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="absolute right-3 text-gray-400 hover:text-white p-1 rounded transition-colors cursor-pointer"
                                        title={showPassword ? "Hide password" : "Show password"}
                                    >
                                        {showPassword ? (
                                            <EyeOff className="w-4 h-4" />
                                        ) : (
                                            <Eye className="w-4 h-4" />
                                        )}
                                    </button>
                                </div>
                            </div>

                            {/* Remember me & Forgot Password */}
                            <div className="flex items-center justify-between text-xs pt-1">
                                <label className="flex items-center gap-2 cursor-pointer select-none text-gray-300">
                                    <input
                                        type="checkbox"
                                        checked={rememberMe}
                                        onChange={(e) => setRememberMe(e.target.checked)}
                                        className="w-4 h-4 rounded border-gray-600 accent-yellow-400 cursor-pointer"
                                    />
                                    <span>Remember me</span>
                                </label>

                                <button
                                    type="button"
                                    onClick={() => alert("Password reset link has been dispatched to your email!")}
                                    className="text-xs text-[#A3A3A3] hover:text-yellow-400 transition-colors cursor-pointer"
                                >
                                    Forgot Password?
                                </button>
                            </div>

                            {/* Sign In Primary Action Button */}
                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full bg-yellow-400 hover:bg-yellow-300 text-black font-extrabold py-3.5 rounded-xl transition-all duration-200 hover:scale-[1.01] shadow-lg shadow-yellow-400/20 text-sm mt-3 cursor-pointer disabled:opacity-60 flex items-center justify-center gap-2"
                            >
                                {loading ? (
                                    <>
                                        <div className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
                                        <span>Signing in...</span>
                                    </>
                                ) : (
                                    <span>Sign In</span>
                                )}
                            </button>
                        </form>

                        {/* Divider */}
                        <div className="relative my-5 max-w-md">
                            <div className="absolute inset-0 flex items-center">
                                <div className="w-full border-t border-white/10" />
                            </div>
                            <div className="relative flex justify-center text-xs">
                                <span className="bg-[#141414] px-3 text-[#A3A3A3]">or continue with</span>
                            </div>
                        </div>

                        {/* Google OAuth Button */}
                        <div className="max-w-md">
                            <button
                                type="button"
                                onClick={handleGoogleSignIn}
                                disabled={googleLoading}
                                className="w-full py-3 px-4 bg-white text-gray-900 hover:bg-gray-100 font-semibold rounded-xl text-sm flex items-center justify-center gap-3 transition-all duration-200 shadow-md hover:shadow-lg cursor-pointer border border-transparent disabled:opacity-75"
                            >
                                <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24">
                                    <path
                                        fill="#4285F4"
                                        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                                    />
                                    <path
                                        fill="#34A853"
                                        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                                    />
                                    <path
                                        fill="#FBBC05"
                                        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                                    />
                                    <path
                                        fill="#EA4335"
                                        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                                    />
                                </svg>
                                <span>{googleLoading ? "Connecting to Google..." : "Continue with Google"}</span>
                            </button>
                        </div>
                    </div>

                    {/* Bottom: Don't have an account? Sign Up */}
                    <div className="pt-8 text-xs text-[#A3A3A3]">
                        Don&apos;t have an account?{" "}
                        <Link
                            to="/register"
                            className="text-yellow-400 font-bold hover:underline transition-all"
                        >
                            Sign Up
                        </Link>
                    </div>
                </div>

                {/* Right Side: Visual Illustration Panel */}
                <div className="p-3 sm:p-4 hidden lg:flex items-center justify-center">
                    <AuthIllustration />
                </div>
            </div>
        </div>
    );
};

export default LoginPage;

