import { useEffect } from "react";
import { X } from "lucide-react";

const TrailerModal = ({ isOpen, onClose, videoKey, title }) => {
    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key === "Escape") onClose();
        };

        if (isOpen) {
            document.body.style.overflow = "hidden";
            window.addEventListener("keydown", handleKeyDown);
        }

        return () => {
            document.body.style.overflow = "unset";
            window.removeEventListener("keydown", handleKeyDown);
        };
    }, [isOpen, onClose]);

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
            <div
                className="relative w-full max-w-4xl bg-[#141414] rounded-2xl overflow-hidden border border-white/10 shadow-2xl"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Modal Header */}
                <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-[#181818]">
                    <h3 className="text-lg font-bold text-white truncate max-w-md">
                        {title ? `${title} – Official Trailer` : "Official Trailer"}
                    </h3>
                    <button
                        onClick={onClose}
                        className="p-1.5 text-gray-400 hover:text-white hover:bg-white/10 rounded-full transition-colors cursor-pointer"
                        aria-label="Close trailer modal"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>

                {/* Video Container */}
                <div className="relative aspect-video w-full bg-black">
                    {videoKey ? (
                        <iframe
                            className="w-full h-full"
                            src={`https://www.youtube-nocookie.com/embed/${videoKey}?autoplay=1&rel=0`}
                            title={title || "Movie Trailer"}
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                        />
                    ) : (
                        <div className="w-full h-full flex flex-col items-center justify-center text-gray-400">
                            <span className="text-5xl mb-3">🎬</span>
                            <p className="text-base font-medium">No trailer available for this movie.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default TrailerModal;

