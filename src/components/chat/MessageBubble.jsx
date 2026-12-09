import MovieMessageCard from "./MovieMessageCard";

/**
 * Formats a timestamp into a short human-readable string.
 */
const formatTime = (ts) => {
    const d = new Date(ts);
    return d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
};

/**
 * MessageBubble – renders a single chat message.
 * isSelf: whether the message was sent by the current user.
 */
const MessageBubble = ({ message, sender, isSelf, showAvatar }) => {
    return (
        <div className={`flex items-end gap-2 ${isSelf ? "flex-row-reverse" : "flex-row"}`}>
            {/* Avatar – shown only for first bubble in a group */}
            <div className="w-7 h-7 shrink-0">
                {!isSelf && showAvatar ? (
                    <div
                        className="w-7 h-7 rounded-full flex items-center justify-center text-sm font-bold select-none"
                        style={{ backgroundColor: sender?.avatarColor || "#8B5CF6" }}
                        title={sender?.username}
                    >
                        {sender?.avatar ?? "?"}
                    </div>
                ) : null}
            </div>

            <div className={`flex flex-col max-w-[72%] ${isSelf ? "items-end" : "items-start"}`}>
                {/* Username label – only on first bubble in group */}
                {!isSelf && showAvatar && (
                    <span className="text-[11px] font-semibold text-[#A1A1AA] mb-1 ml-1">
                        {sender?.username}
                    </span>
                )}

                {/* Movie card type */}
                {message.type === "movie" ? (
                    <MovieMessageCard movie={message.movie} isSelf={isSelf} />
                ) : (
                    <div
                        className={`px-3.5 py-2 rounded-2xl text-sm leading-relaxed break-words ${
                            isSelf
                                ? "bg-[#8B5CF6] text-white rounded-br-sm"
                                : "bg-[#1C1C26] text-white border border-[#2A2A35] rounded-bl-sm"
                        }`}
                    >
                        {message.text}
                    </div>
                )}

                {/* Timestamp */}
                <span className="text-[10px] text-[#52525B] mt-1 px-1">
                    {formatTime(message.timestamp)}
                </span>
            </div>
        </div>
    );
};

export default MessageBubble;

