import { Search, MoreVertical, Phone, Video } from "lucide-react";

const ChatHeader = ({ user }) => {
    if (!user) return null;

    return (
        <div className="shrink-0 flex items-center justify-between px-5 py-3.5 border-b border-white/10 bg-[#111111]">
            {/* Left: Avatar + Name + Status */}
            <div className="flex items-center gap-3">
                <div className="relative shrink-0">
                    <div
                        className="w-9 h-9 rounded-full flex items-center justify-center text-lg font-bold select-none"
                        style={{ backgroundColor: user.avatarColor || "#FACC15" }}
                    >
                        {user.avatar}
                    </div>
                    <span
                        className={`absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full border-2 border-[#111111] ${
                            user.online ? "bg-green-500" : "bg-neutral-500"
                        }`}
                    />
                </div>
                <div>
                    <p className="text-sm font-bold text-white leading-tight">{user.username}</p>
                    <p className={`text-[11px] font-medium ${user.online ? "text-green-400" : "text-neutral-500"}`}>
                        {user.online ? "Online" : "Offline"}
                    </p>
                </div>
            </div>

            {/* Right: Actions */}
            <div className="flex items-center gap-1">
                <button title="Voice call (coming soon)" className="p-2 rounded-lg text-[#A3A3A3] hover:text-yellow-400 hover:bg-white/5 transition-colors cursor-pointer">
                    <Phone className="w-4 h-4" />
                </button>
                <button title="Video call (coming soon)" className="p-2 rounded-lg text-[#A3A3A3] hover:text-yellow-400 hover:bg-white/5 transition-colors cursor-pointer">
                    <Video className="w-4 h-4" />
                </button>
                <button title="Search messages (coming soon)" className="p-2 rounded-lg text-[#A3A3A3] hover:text-yellow-400 hover:bg-white/5 transition-colors cursor-pointer">
                    <Search className="w-4 h-4" />
                </button>
                <button title="More options" className="p-2 rounded-lg text-[#A3A3A3] hover:text-yellow-400 hover:bg-white/5 transition-colors cursor-pointer">
                    <MoreVertical className="w-4 h-4" />
                </button>
            </div>
        </div>
    );
};

export default ChatHeader;
