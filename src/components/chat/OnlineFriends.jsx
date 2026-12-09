/**
 * OnlineFriends – horizontal strip of online users shown above the DM list.
 */
const OnlineFriends = ({ users, onSelect }) => {
    const online = users.filter((u) => u.online);
    if (online.length === 0) return null;

    return (
        <div className="px-3 pt-3 pb-2">
            <p className="text-[10px] font-bold text-[#52525B] uppercase tracking-wider mb-2 px-1">
                Online — {online.length}
            </p>
            <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
                {online.map((user) => (
                    <button
                        key={user.id}
                        onClick={() => onSelect(user)}
                        className="flex flex-col items-center gap-1 group cursor-pointer shrink-0"
                        title={user.username}
                    >
                        <div className="relative">
                            <div
                                className="w-10 h-10 rounded-full flex items-center justify-center text-lg group-hover:scale-110 transition-transform select-none"
                                style={{ backgroundColor: user.avatarColor }}
                            >
                                {user.avatar}
                            </div>
                            <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-[#15151C]" />
                        </div>
                        <span className="text-[9px] text-[#A1A1AA] group-hover:text-white transition-colors max-w-[40px] truncate">
                            {user.username}
                        </span>
                    </button>
                ))}
            </div>
        </div>
    );
};

export default OnlineFriends;

