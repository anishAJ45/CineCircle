// ============================================================
// CineCircle Chat – Mock Data
// Swap this file for real API calls + Socket.IO in the future.
// ============================================================

export const MOCK_USERS = [
    {
        id: "u1",
        username: "Alex",
        avatar: "🎬",
        avatarColor: "#8B5CF6",
        online: true,
        bio: "Film nerd. Nolan fan forever.",
    },
    {
        id: "u2",
        username: "John",
        avatar: "🎥",
        avatarColor: "#EC4899",
        online: true,
        bio: "Sci-fi obsessed. Currently rewatching Dune.",
    },
    {
        id: "u3",
        username: "Sarah",
        avatar: "🍿",
        avatarColor: "#F59E0B",
        online: false,
        bio: "Drama & thriller enthusiast.",
    },
    {
        id: "u4",
        username: "David",
        avatar: "🎞️",
        avatarColor: "#10B981",
        online: true,
        bio: "Every movie is worth watching at least once.",
    },
];

export const MOCK_MOVIES = [
    {
        id: 157336,
        title: "Interstellar",
        poster_path: "/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
        release_date: "2014-11-05",
        vote_average: 8.6,
    },
    {
        id: 27205,
        title: "Inception",
        poster_path: "/oYuLEt3zVCKq57qu2F8dT7NIa6f.jpg",
        release_date: "2010-07-16",
        vote_average: 8.8,
    },
    {
        id: 438631,
        title: "Dune: Part One",
        poster_path: "/d5NXSklXo0qyIYkgV48Zp8EuINz.jpg",
        release_date: "2021-09-15",
        vote_average: 7.9,
    },
    {
        id: 155,
        title: "The Dark Knight",
        poster_path: "/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
        release_date: "2008-07-18",
        vote_average: 9.0,
    },
];

// Current logged-in user (mock — replace with real auth context later)
export const CURRENT_USER = {
    id: "me",
    username: "You",
    avatar: "🎬",
    avatarColor: "#FACC15",
    online: true,
};

export const MOCK_CONVERSATIONS = [
    {
        id: "conv1",
        participantId: "u1",
        unread: 2,
        messages: [
            {
                id: "m1",
                senderId: "u1",
                text: "Dude, have you watched Interstellar yet? 🚀",
                timestamp: "2026-11-19T08:00:00Z",
                type: "text",
            },
            {
                id: "m2",
                senderId: "me",
                text: "Yes! The docking scene literally gave me goosebumps.",
                timestamp: "2026-11-19T08:02:00Z",
                type: "text",
            },
            {
                id: "m3",
                senderId: "u1",
                text: "Hans Zimmer's score is unmatched. Here's the movie:",
                timestamp: "2026-11-19T08:04:00Z",
                type: "text",
            },
            {
                id: "m4",
                senderId: "u1",
                text: "",
                timestamp: "2026-11-19T08:04:30Z",
                type: "movie",
                movie: MOCK_MOVIES[0],
            },
            {
                id: "m5",
                senderId: "me",
                text: "10/10, no notes. Pure cinema.",
                timestamp: "2026-11-19T08:06:00Z",
                type: "text",
            },
            {
                id: "m6",
                senderId: "u1",
                text: "Watch Inception next if you haven't yet!",
                timestamp: "2026-11-19T08:08:00Z",
                type: "text",
            },
            {
                id: "m7",
                senderId: "u1",
                text: "Are you free tonight to watch it together?",
                timestamp: "2026-11-19T08:10:00Z",
                type: "text",
            },
        ],
    },
    {
        id: "conv2",
        participantId: "u2",
        unread: 0,
        messages: [
            {
                id: "m8",
                senderId: "u2",
                text: "Dune Part Two is insane. Way better than the first.",
                timestamp: "2026-11-18T20:00:00Z",
                type: "text",
            },
            {
                id: "m9",
                senderId: "me",
                text: "Denis Villeneuve is a genius. Period.",
                timestamp: "2026-11-18T20:05:00Z",
                type: "text",
            },
            {
                id: "m10",
                senderId: "u2",
                text: "Zendaya absolutely carried in Part 2 🔥",
                timestamp: "2026-11-18T20:07:00Z",
                type: "text",
            },
            {
                id: "m11",
                senderId: "u2",
                text: "",
                timestamp: "2026-11-18T20:08:00Z",
                type: "movie",
                movie: MOCK_MOVIES[2],
            },
            {
                id: "m12",
                senderId: "me",
                text: "The sandworm riding scene is my new religion.",
                timestamp: "2026-11-18T20:10:00Z",
                type: "text",
            },
        ],
    },
    {
        id: "conv3",
        participantId: "u3",
        unread: 1,
        messages: [
            {
                id: "m13",
                senderId: "me",
                text: "Hey Sarah, what did you think of The Dark Knight?",
                timestamp: "2026-11-17T15:00:00Z",
                type: "text",
            },
            {
                id: "m14",
                senderId: "u3",
                text: "Heath Ledger's Joker is the greatest villain performance of all time.",
                timestamp: "2026-11-17T15:05:00Z",
                type: "text",
            },
            {
                id: "m15",
                senderId: "u3",
                text: "",
                timestamp: "2026-11-17T15:06:00Z",
                type: "movie",
                movie: MOCK_MOVIES[3],
            },
            {
                id: "m16",
                senderId: "u3",
                text: "No debate. Best superhero film ever made.",
                timestamp: "2026-11-17T15:08:00Z",
                type: "text",
            },
        ],
    },
    {
        id: "conv4",
        participantId: "u4",
        unread: 0,
        messages: [
            {
                id: "m17",
                senderId: "u4",
                text: "Inception or Interstellar — which is better?",
                timestamp: "2026-11-16T10:00:00Z",
                type: "text",
            },
            {
                id: "m18",
                senderId: "me",
                text: "Inception for the concept, Interstellar for the emotion.",
                timestamp: "2026-11-16T10:05:00Z",
                type: "text",
            },
            {
                id: "m19",
                senderId: "u4",
                text: "Solid answer. I'll give it a 9/10.",
                timestamp: "2026-11-16T10:07:00Z",
                type: "text",
            },
        ],
    },
];

