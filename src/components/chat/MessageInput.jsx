import { useState, useRef, useCallback } from "react";
import { Send, Smile, Paperclip, Film } from "lucide-react";
import { MOCK_MOVIES } from "../../data/chatMockData";

/**
 * MessageInput – the message composer at the bottom of the chat window.
 * Calls onSend(text) or onSendMovie(movie) on submit.
 * Supports Enter to send, Shift+Enter for newline.
 * Ready to wire up to Socket.IO later.
 */
const MessageInput = ({ onSend, onSendMovie, disabled }) => {
    const [text, setText] = useState("");
    const [showMoviePicker, setShowMoviePicker] = useState(false);
    const textareaRef = useRef(null);

    const submit = useCallback(() => {
        const trimmed = text.trim();
        if (!trimmed || disabled) return;
        onSend(trimmed);
        setText("");
        setShowMoviePicker(false);
        textareaRef.current?.focus();
    }, [text, disabled, onSend]);

    const handleKeyDown = (e) => {
        if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            submit();
        }
    };

    const handleMovieShare = (movie) => {
        onSendMovie(movie);
        setShowMoviePicker(false);
    };

    return (
        <div className="relative shrink-0 px-4 py-3 border-t border-[#2A2A35] bg-[#0B0B0F]">

            {/* Movie Picker Popover */}
            {showMoviePicker && (
                <div className="absolute bottom-full left-4 mb-2 w-72 bg-[#15151C] border border-[#2A2A35] rounded-xl shadow-2xl shadow-black/60 overflow-hidden z-50">
                    <div className="px-3 py-2.5 border-b border-[#2A2A35]">
                        <p className="text-xs font-bold text-white flex items-center gap-1.5">
                            <Film className="w-3.5 h-3.5 text-purple-400" />
                            Share a Movie
                        </p>
                    </div>
                    <div className="max-h-60 overflow-y-auto no-scrollbar">
                        {MOCK_MOVIES.map((movie) => (
                            <button
                                key={movie.id}
                                onClick={() => handleMovieShare(movie)}
                                className="w-full flex items-center gap-3 px-3 py-2.5 hover:bg-[#1C1C26] transition-colors text-left cursor-pointer"
                            >
                                <div className="w-8 h-12 rounded bg-[#1C1C26] overflow-hidden shrink-0">
                                    {movie.poster_path ? (
                                        <img
                                            src={`https://image.tmdb.org/t/p/w92${movie.poster_path}`}
                                            alt={movie.title}
                                            className="w-full h-full object-cover"
                                        />
                                    ) : (
                                        <div className="w-full h-full flex items-center justify-center text-xs">🎬</div>
                                    )}
                                </div>
                                <div>
                                    <p className="text-xs font-semibold text-white line-clamp-1">{movie.title}</p>
                                    <p className="text-[10px] text-[#A1A1AA]">{movie.release_date?.slice(0, 4)} · ⭐ {movie.vote_average?.toFixed(1)}</p>
                                </div>
                            </button>
                        ))}
                    </div>
                </div>
            )}

            <div className="flex items-end gap-2">
                {/* Attachment / Movie picker */}
                <div className="flex items-center gap-1 pb-2">
                    <button
                        onClick={() => setShowMoviePicker((s) => !s)}
                        title="Share a movie"
                        className={`p-2 rounded-lg transition-colors cursor-pointer ${
                            showMoviePicker
                                ? "text-purple-400 bg-purple-500/10"
                                : "text-[#A1A1AA] hover:text-white hover:bg-[#1C1C26]"
                        }`}
                    >
                        <Film className="w-4 h-4" />
                    </button>
                    <button
                        title="Attachment (coming soon)"
                        className="p-2 rounded-lg text-[#A1A1AA] hover:text-white hover:bg-[#1C1C26] transition-colors cursor-pointer"
                    >
                        <Paperclip className="w-4 h-4" />
                    </button>
                </div>

                {/* Text area */}
                <div className="flex-1 relative">
                    <textarea
                        ref={textareaRef}
                        value={text}
                        onChange={(e) => setText(e.target.value)}
                        onKeyDown={handleKeyDown}
                        placeholder="Message... (Enter to send, Shift+Enter for new line)"
                        disabled={disabled}
                        rows={1}
                        className="w-full resize-none bg-[#1C1C26] border border-[#2A2A35] focus:border-purple-500/50 rounded-xl px-4 py-2.5 text-sm text-white placeholder:text-[#52525B] focus:outline-none transition-colors leading-relaxed disabled:opacity-50 max-h-32 overflow-y-auto no-scrollbar"
                        style={{ minHeight: "42px" }}
                        onInput={(e) => {
                            e.target.style.height = "auto";
                            e.target.style.height = Math.min(e.target.scrollHeight, 128) + "px";
                        }}
                    />
                    <button
                        title="Emoji (coming soon)"
                        className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-[#A1A1AA] hover:text-yellow-400 transition-colors cursor-pointer"
                    >
                        <Smile className="w-4 h-4" />
                    </button>
                </div>

                {/* Send button */}
                <button
                    onClick={submit}
                    disabled={!text.trim() || disabled}
                    className="pb-2 p-2 bg-purple-600 hover:bg-purple-500 disabled:bg-[#2A2A35] disabled:text-[#52525B] text-white rounded-xl transition-all duration-200 hover:scale-105 disabled:scale-100 disabled:cursor-not-allowed cursor-pointer"
                    title="Send message"
                >
                    <Send className="w-4 h-4" />
                </button>
            </div>
        </div>
    );
};

export default MessageInput;

