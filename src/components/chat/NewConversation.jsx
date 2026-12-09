import { useState } from "react";
import { X, Search, MessageCirclePlus } from "lucide-react";

/**
 * NewConversation – modal/panel to search users and start a new DM.
 * onSelect(user) triggers opening or creating a conversation.
 */
const NewConversation = ({ users, existingConversations, onSelect, onClose }) => {
    const [query, setQuery] = useState("");

    const filtered = users.filter((u) =>
        u.username.toLowerCase().includes(query.toLowerCase())
    );

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
            <div className="w-full max-w-sm bg-[#15151C] border border-[#2A2A35] rounded-2xl shadow-2xl shadow-black/80 overflow-hidden">
                {/* Header */}
                <div className="flex items-center justify-between px-4 py-3.5 border-b border-[#2A2A35]">
                    <div className="flex items-center gap-2">
                        <MessageCirclePlus className="w-4 h-4 text-purple-400" />
                        <span className="text-sm font-bold text-white">New Message</span>
                    </div>
                    <button
                        onClick={onClose}
                        className="p-1.5 rounded-lg text-[#A1A1AA] hover:text-white hover:bg-[#1C1C26] transition-colors cursor-pointer"
                    >
                        <X className="w-4 h-4" />
                    </button>
                </div>

                {/* Search */}
                <div className="px-4 py-3 border-b border-[#2A2A35]">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#52525B]" />
                        <input
                            autoFocus
                            type="text"
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            placeholder="Search by username…"
                            className="w-full pl-9 pr-3 py-2 bg-[#1C1C26] border border-[#2A2A35] rounded-lg text-sm text-white placeholder:text-[#52525B] focus:outline-none focus:border-purple-500/60 transition-colors"
                        />
                    </div>
                </div>

                {/* User List */}
                <div className="max-h-72 overflow-y-auto no-scrollbar">
                    {filtered.length === 0 ? (
                        <div className="py-8 text-center text-[#A1A1AA] text-sm">
                            No users found.
                        </div>
                    ) : (
                        filtered.map((user) => {
                            const hasConv = existingConversations.some(
                                (c) => c.participantId === user.id
                            );
                            return (
                                <button
                                    key={user.id}
                                    onClick={() => onSelect(user)}
                                    className="w-full flex items-center gap-3 px-4 py-3 hover:bg-[#1C1C26] transition-colors cursor-pointer text-left"
                                >
                                    <div className="relative shrink-0">
                                        <div
                                            className="w-10 h-10 rounded-full flex items-center justify-center text-lg font-bold select-none"
                                            style={{ backgroundColor: user.avatarColor }}
                                        >
                                            {user.avatar}
                                        </div>
                                        <span
                                            className={`absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full border-2 border-[#15151C] ${
                                                user.online ? "bg-green-500" : "bg-[#52525B]"
                                            }`}
                                        />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <p className="text-sm font-semibold text-white">
                                            {user.username}
                                        </p>
                                        <p className="text-[11px] text-[#A1A1AA] truncate">
                                            {user.bio}
                                        </p>
                                    </div>
                                    {hasConv && (
                                        <span className="text-[10px] text-purple-400 font-medium shrink-0">
                                            Existing
                                        </span>
                                    )}
                                </button>
                            );
                        })
                    )}
                </div>
            </div>
        </div>
    );
};

export default NewConversation;

