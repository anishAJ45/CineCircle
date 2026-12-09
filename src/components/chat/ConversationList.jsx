import { useState } from "react";
import { Search, MessageCirclePlus } from "lucide-react";
import OnlineFriends from "./OnlineFriends";
import ConversationItem from "./ConversationItem";

/**
 * ConversationList (Chat Sidebar) – the ~280px left panel showing DMs.
 */
const ConversationList = ({
    conversations,
    users,
    activeConvId,
    onSelectConv,
    onNewMessage,
}) => {
    const [searchQuery, setSearchQuery] = useState("");

    const getUserForConv = (conv) => users.find((u) => u.id === conv.participantId);

    const filtered = conversations.filter((conv) => {
        const user = getUserForConv(conv);
        if (!user) return false;
        return user.username.toLowerCase().includes(searchQuery.toLowerCase());
    });

    // Sort: unread first, then alphabetical
    const sorted = [...filtered].sort((a, b) => (b.unread || 0) - (a.unread || 0));

    return (
        <div className="w-[270px] shrink-0 bg-[#15151C] border-r border-[#2A2A35] flex flex-col overflow-hidden">
            {/* Header */}
            <div className="px-4 pt-4 pb-2 shrink-0">
                <div className="flex items-center justify-between mb-3">
                    <h2 className="text-sm font-bold text-white">Messages</h2>
                    <button
                        onClick={onNewMessage}
                        className="p-1.5 rounded-lg text-[#A1A1AA] hover:text-purple-400 hover:bg-[#1C1C26] transition-colors cursor-pointer"
                        title="New message"
                    >
                        <MessageCirclePlus className="w-4 h-4" />
                    </button>
                </div>

                {/* Search */}
                <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#52525B]" />
                    <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search conversations…"
                        className="w-full pl-9 pr-3 py-2 bg-[#1C1C26] border border-[#2A2A35] rounded-lg text-xs text-white placeholder:text-[#52525B] focus:outline-none focus:border-purple-500/40 transition-colors"
                    />
                </div>
            </div>

            {/* Online friends strip */}
            <OnlineFriends
                users={users}
                onSelect={(user) => {
                    const existing = conversations.find((c) => c.participantId === user.id);
                    if (existing) onSelectConv(existing.id);
                    else onNewMessage();
                }}
            />

            {/* Divider */}
            <div className="mx-4 my-1 border-t border-[#2A2A35]" />

            {/* DM List */}
            <div className="flex-1 overflow-y-auto no-scrollbar px-2 pb-4 space-y-1">
                <p className="text-[10px] font-bold text-[#52525B] uppercase tracking-wider px-2 py-2">
                    Direct Messages
                </p>
                {sorted.length === 0 ? (
                    <div className="py-8 text-center text-[#A1A1AA] text-xs">
                        No conversations found.
                    </div>
                ) : (
                    sorted.map((conv) => (
                        <ConversationItem
                            key={conv.id}
                            conversation={conv}
                            user={getUserForConv(conv)}
                            isActive={conv.id === activeConvId}
                            onClick={() => onSelectConv(conv.id)}
                        />
                    ))
                )}
            </div>
        </div>
    );
};

export default ConversationList;

