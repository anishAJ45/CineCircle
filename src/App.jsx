import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { Toaster } from "sonner";
import { ToastProvider } from "./context/ToastContext";
import { WatchlistProvider } from "./context/WatchlistContext";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import HomePage from "./pages/HomePage";
import ExplorePage from "./pages/ExplorePage";
import MovieDetailsPage from "./pages/MovieDetailsPage";
import WatchlistPage from "./pages/WatchlistPage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import ChatPage from "./pages/ChatPage";

function App() {
    return (
        <ToastProvider>
            <WatchlistProvider>
                <Router>
                    <div className="min-h-screen bg-[#090909] text-white flex flex-col selection:bg-yellow-400 selection:text-black">
                        <Navbar />
                        <main className="flex-1">
                            <Routes>
                                <Route path="/" element={<HomePage />} />
                                <Route path="/explore" element={<ExplorePage />} />
                                <Route path="/movie/:id" element={<MovieDetailsPage />} />
                                <Route path="/watchlist" element={<WatchlistPage />} />
                                <Route path="/login" element={<LoginPage />} />
                                <Route path="/register" element={<RegisterPage />} />
                                <Route path="/chat" element={<ChatPage />} />
                                <Route path="*" element={<Navigate to="/" replace />} />
                            </Routes>
                        </main>
                        {/* Hide footer on /chat since chat has its own full-height layout */}
                        <Routes>
                            <Route path="/chat" element={null} />
                            <Route path="*" element={<Footer />} />
                        </Routes>
                    </div>
                    <Toaster position="bottom-right" richColors theme="dark" closeButton />
                </Router>
            </WatchlistProvider>
        </ToastProvider>
    );
}

export default App;
