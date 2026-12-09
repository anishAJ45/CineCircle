import { useState, useCallback } from "react";
import ChatHeader from "./ChatHeader";
import MessageList from "./MessageList";
import MessageInput from "./MessageInput";
import { CURRENT_USER } from "../../data/chatMockData";

let _msgId = 1000;
const newId = () => `msg-${++_msgId}`;

/**
 * ChatWindow – the main conversation panel.
 * Manages local message state; ready for Socket.IO integration.
 */
const ChatWindow = ({ conversation, activeUser, allUsers }) => {
    const [messages, setMessages] = useState(conversation?.messages ?? []);
    const [isTyping, setIsTyping] = useState(false);

    // Sync messages when conversation changes
    const prevConvId = useRef(null);
    if (conversation?.id !== prevConvId.current) {
        prevConvId.current = conversation?.id;
        setMessages(conversation?.messages ?? []);
        setIsTyping(false);
    }

    const handleSend = useCallback(
        (text) => {
            if (!text.trim()) return;
            const msg = {
                id: newId(),
                senderId: CURRENT_USER.id,
                text,
                timestamp: new Date().toISOString(),
                type: "text",
            };
            setMessages((prev) => [...prev, msg]);

            // Simulate typing + reply after a short delay
            setIsTyping(true);
            setTimeout(() => {
                setIsTyping(false);
                const replies = [
                    "Totally agree! 🎬",
                    "That's a great take!",
                    "Have you seen the director's cut?",
                    "I need to rewatch that scene 🔥",
                    "10/10 no notes.",
                ];
                const reply = {
                    id: newId(),
                    senderId: activeUser?.id,
                    text: replies[Math.floor(Math.random() * replies.length)],
                    timestamp: new Date().toISOString(),
                    type: "text",
                };
                setMessages((prev) => [...prev, reply]);
            }, 1500 + Math.random() * 1000);
        },
        [activeUser]
    );

    const handleSendMovie = useCallback(
        (movie) => {
            const msg = {
                id: newId(),
                senderId: CURRENT_USER.id,
                text: "",
                timestamp: new Date().toISOString(),
                type: "movie",
                movie,
            };
            setMessages((prev) => [...prev, msg]);
        },
        []
    );

    if (!conversation || !activeUser) {
        return (
            <div className="flex-1 flex flex-col items-center justify-center gap-4 bg-[#0B0B0F] text-center p-8">
                <span className="text-6xl">🎬</span>
                <div>
                    <p className="text-white font-bold text-lg">Welcome to CineCircle Chat</p>
                    <p className="text-[#A1A1AA] text-sm mt-1">
                        Select a conversation to start discussing your favourite movies!
                    </p>
                </div>
            </div>
        );
    }

    return (
        <div className="flex-1 flex flex-col min-w-0 bg-[#0B0B0F] overflow-hidden">
            <ChatHeader user={activeUser} />
            <MessageList
                messages={messages}
                users={allUsers}
                isTyping={isTyping}
                typingUser={activeUser}
            />
            <MessageInput
                onSend={handleSend}
                onSendMovie={handleSendMovie}
                disabled={false}
            />
        </div>
    );
};

// useRef needs to be imported
import { useRef } from "react";

export default ChatWindow;

