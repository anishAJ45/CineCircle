/**
 * ConversationItem – a single row in the DM list.
 */
const ConversationItem = ({ conversation, user, isActive, onClick }) => {
    const lastMsg = conversation.messages[conversation.messages.length - 1];
    const preview =
        lastMsg?.type === "movie"
            ? `🎬 Shared ${lastMsg.movie?.title ?? "a movie"}`
            : lastMsg?.text ?? "No messages yet";

    const timeStr = lastMsg
        ? new Date(lastMsg.timestamp).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
        : "";

    return (
        <button
            onClick={onClick}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-150 cursor-pointer text-left group ${
                isActive
                    ? "bg-[#1C1C26] border border-purple-500/30"
                    : "hover:bg-[#1C1C26]/60 border border-transparent"
            }`}
        >
            {/* Avatar */}
            <div className="relative shrink-0">
                <div
                    className="w-10 h-10 rounded-full flex items-center justify-center text-lg select-none font-bold"
                    style={{ backgroundColor: user?.avatarColor || "#8B5CF6" }}
                >
                    {user?.avatar ?? "?"}
                </div>
                <span
                    className={`absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full border-2 border-[#15151C] ${
                        user?.online ? "bg-green-500" : "bg-[#52525B]"
                    }`}
                />
            </div>

            {/* Text */}
            <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                    <span
                        className={`text-sm font-semibold truncate ${
                            isActive ? "text-white" : "text-[#E4E4E7] group-hover:text-white"
                        }`}
                    >
                        {user?.username}
                    </span>
                    <span className="text-[10px] text-[#52525B] shrink-0 ml-2">{timeStr}</span>
                </div>
                <div className="flex items-center justify-between mt-0.5">
                    <p className="text-[11px] text-[#A1A1AA] truncate flex-1">{preview}</p>
                    {conversation.unread > 0 && (
                        <span className="ml-2 shrink-0 w-4 h-4 rounded-full bg-purple-600 text-[9px] font-bold text-white flex items-center justify-center">
                            {conversation.unread}
                        </span>
                    )}
                </div>
            </div>
        </button>
    );
};

export default ConversationItem;

