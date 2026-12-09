import { useEffect, useRef } from "react";
import MessageBubble from "./MessageBubble";
import { CURRENT_USER } from "../../data/chatMockData";

/**
 * Formats a date as "Today", "Yesterday", or a date string.
 */
const formatDateSeparator = (ts) => {
    const d = new Date(ts);
    const today = new Date();
    const yesterday = new Date();
    yesterday.setDate(today.getDate() - 1);

    if (d.toDateString() === today.toDateString()) return "Today";
    if (d.toDateString() === yesterday.toDateString()) return "Yesterday";
    return d.toLocaleDateString([], { month: "long", day: "numeric" });
};

/**
 * MessageList – scrollable area showing all messages in a conversation.
 * Also shows a typing indicator when isTyping === true.
 */
const MessageList = ({ messages, users, isTyping, typingUser }) => {
    const bottomRef = useRef(null);

    // Auto-scroll to the latest message
    useEffect(() => {
        bottomRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages, isTyping]);

    if (!messages || messages.length === 0) {
        return (
            <div className="flex-1 flex flex-col items-center justify-center gap-3 text-center p-8">
                <span className="text-5xl">💬</span>
                <p className="text-[#A1A1AA] text-sm font-medium">
                    No messages yet. Say hello!
                </p>
            </div>
        );
    }

    // Group messages by date to insert date separators
    const withSeparators = [];
    let lastDate = null;

    messages.forEach((msg, idx) => {
        const msgDate = new Date(msg.timestamp).toDateString();
        if (msgDate !== lastDate) {
            withSeparators.push({ type: "separator", id: `sep-${msg.id}`, label: formatDateSeparator(msg.timestamp) });
            lastDate = msgDate;
        }
        const isSelf = msg.senderId === CURRENT_USER.id;
        const prevMsg = messages[idx - 1];
        const showAvatar = !isSelf && (idx === 0 || prevMsg?.senderId !== msg.senderId);
        withSeparators.push({ type: "message", msg, isSelf, showAvatar });
    });

    return (
        <div className="flex-1 overflow-y-auto px-4 py-4 space-y-2 no-scrollbar">
            {withSeparators.map((item) => {
                if (item.type === "separator") {
                    return (
                        <div key={item.id} className="flex items-center gap-3 my-3">
                            <div className="flex-1 h-px bg-[#2A2A35]" />
                            <span className="text-[11px] text-[#52525B] font-medium shrink-0">
                                {item.label}
                            </span>
                            <div className="flex-1 h-px bg-[#2A2A35]" />
                        </div>
                    );
                }
                const { msg, isSelf, showAvatar } = item;
                const sender = users.find((u) => u.id === msg.senderId);
                return (
                    <MessageBubble
                        key={msg.id}
                        message={msg}
                        sender={sender}
                        isSelf={isSelf}
                        showAvatar={showAvatar}
                    />
                );
            })}

            {/* Typing Indicator */}
            {isTyping && typingUser && (
                <div className="flex items-end gap-2">
                    <div
                        className="w-7 h-7 rounded-full flex items-center justify-center text-sm shrink-0"
                        style={{ backgroundColor: typingUser.avatarColor || "#8B5CF6" }}
                    >
                        {typingUser.avatar}
                    </div>
                    <div className="bg-[#1C1C26] border border-[#2A2A35] px-4 py-2.5 rounded-2xl rounded-bl-sm flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#A1A1AA] animate-bounce" style={{ animationDelay: "0ms" }} />
                        <span className="w-1.5 h-1.5 rounded-full bg-[#A1A1AA] animate-bounce" style={{ animationDelay: "150ms" }} />
                        <span className="w-1.5 h-1.5 rounded-full bg-[#A1A1AA] animate-bounce" style={{ animationDelay: "300ms" }} />
                    </div>
                </div>
            )}

            <div ref={bottomRef} />
        </div>
    );
};

export default MessageList;

