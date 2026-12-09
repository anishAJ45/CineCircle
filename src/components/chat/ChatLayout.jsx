import { useState } from "react";
import ConversationList from "./ConversationList";
import ChatWindow from "./ChatWindow";
import NewConversation from "./NewConversation";
import {
    MOCK_USERS,
    MOCK_CONVERSATIONS,
    CURRENT_USER,
} from "../../data/chatMockData";

let _convId = 100;

/**
 * ChatLayout – top-level chat container that fills the page content area.
 * Manages conversation state; no backend yet — all mock data.
 *
 * Socket.IO integration point: replace setConversations updates
 * with real-time event emitters/listeners.
 */
const ChatLayout = () => {
    const [users] = useState(MOCK_USERS);
    const [conversations, setConversations] = useState(MOCK_CONVERSATIONS);
    const [activeConvId, setActiveConvId] = useState(MOCK_CONVERSATIONS[0].id);
    const [showNewConv, setShowNewConv] = useState(false);

    const activeConv = conversations.find((c) => c.id === activeConvId) ?? null;
    const activeUser = activeConv
        ? users.find((u) => u.id === activeConv.participantId) ?? null
        : null;

    const handleSelectConv = (convId) => {
        // Mark messages as read when opening
        setConversations((prev) =>
            prev.map((c) => (c.id === convId ? { ...c, unread: 0 } : c))
        );
        setActiveConvId(convId);
    };

    const handleNewConvSelect = (user) => {
        setShowNewConv(false);
        // Check if a DM with this user already exists
        const existing = conversations.find((c) => c.participantId === user.id);
        if (existing) {
            handleSelectConv(existing.id);
            return;
        }
        // Create a new empty conversation
        const newConv = {
            id: `conv-${++_convId}`,
            participantId: user.id,
            unread: 0,
            messages: [],
        };
        setConversations((prev) => [newConv, ...prev]);
        setActiveConvId(newConv.id);
    };

    return (
        <div className="flex h-[calc(100vh-65px)] bg-[#0B0B0F] overflow-hidden">
            {/* Conversation Sidebar */}
            <ConversationList
                conversations={conversations}
                users={users}
                activeConvId={activeConvId}
                onSelectConv={handleSelectConv}
                onNewMessage={() => setShowNewConv(true)}
            />

            {/* Main Chat Window */}
            <ChatWindow
                key={activeConvId}
                conversation={activeConv}
                activeUser={activeUser}
                allUsers={[...users, CURRENT_USER]}
            />

            {/* New Conversation Modal */}
            {showNewConv && (
                <NewConversation
                    users={users}
                    existingConversations={conversations}
                    onSelect={handleNewConvSelect}
                    onClose={() => setShowNewConv(false)}
                />
            )}
        </div>
    );
};

export default ChatLayout;

