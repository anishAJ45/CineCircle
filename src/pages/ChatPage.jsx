import ChatLayout from "../components/chat/ChatLayout";
import { MessageSquare } from "lucide-react";

/**
 * ChatPage – the route component for /chat.
 * Renders the full Discord-inspired chat interface inside the existing app layout.
 */
const ChatPage = () => {
    return (
        <div className="flex flex-col h-full">
            {/* Page title bar (above chat layout) */}
            <div className="shrink-0 flex items-center gap-2 px-5 py-3 bg-[#0B0B0F] border-b border-[#2A2A35]">
                <MessageSquare className="w-4 h-4 text-purple-400" />
                <h1 className="text-sm font-bold text-white">CineCircle Chat</h1>
                <span className="ml-2 text-[10px] font-medium text-[#52525B] bg-[#1C1C26] px-2 py-0.5 rounded-full border border-[#2A2A35]">
                    Beta
                </span>
            </div>

            {/* Chat Application */}
            <ChatLayout />
        </div>
    );
};

export default ChatPage;

