import React from "react";

const AuthIllustration = () => {
    return (
        <div className="relative w-full h-full min-h-[460px] lg:min-h-[620px] rounded-[1.8rem] sm:rounded-[2.2rem] overflow-hidden bg-gradient-to-br from-[#18150c] via-[#12110a] to-[#0a0a08] flex items-center justify-center p-6 select-none border border-yellow-400/10">
            {/* Ambient Lighting / Glows */}
            <div className="absolute top-1/4 right-1/4 w-80 h-80 bg-yellow-400/10 rounded-full blur-[100px] pointer-events-none" />
            <div className="absolute bottom-1/3 left-1/4 w-72 h-72 bg-amber-500/10 rounded-full blur-[90px] pointer-events-none" />

            {/* Background Clouds (SVG) */}
            <svg
                className="absolute inset-0 w-full h-full pointer-events-none opacity-40"
                viewBox="0 0 500 600"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
            >
                {/* Top-right cloud */}
                <path
                    d="M420 80C420 57.9 437.9 40 460 40C477.5 40 492.3 51.3 497.5 67.2C503.2 65.1 509.4 64 516 64C535.9 64 552 80.1 552 100C552 119.9 535.9 136 516 136H436C418.3 136 404 121.7 404 104C404 90.7 412.1 79.3 423.8 74.5C421.3 76.2 420 78 420 80Z"
                    fill="url(#cloudGrad1)"
                />
                {/* Top-left cloud */}
                <path
                    d="M50 140C50 120 66 104 86 104C102 104 115 114 120 128C125 126 130 125 136 125C154 125 168 139 168 157C168 175 154 189 136 189H66C47 189 32 174 32 155C32 142 40 131 50 126V140Z"
                    fill="url(#cloudGrad2)"
                />
                {/* Bottom-right cloud */}
                <path
                    d="M360 490C360 468 378 450 400 450C417 450 432 461 437 477C443 475 449 474 456 474C476 474 492 490 492 510C492 530 476 546 456 546H376C358 546 344 532 344 514C344 501 352 489 364 484V490Z"
                    fill="url(#cloudGrad1)"
                />
                {/* Bottom-left cloud */}
                <path
                    d="M20 530C20 508 38 490 60 490C77 490 92 501 97 517C103 515 109 514 116 514C136 514 152 530 152 550C152 570 136 586 116 586H36C18 586 4 572 4 554C4 541 12 529 24 524V530Z"
                    fill="url(#cloudGrad2)"
                />
                <defs>
                    <linearGradient id="cloudGrad1" x1="400" y1="40" x2="520" y2="136" gradientUnits="userSpaceOnUse">
                        <stop stopColor="#FACC15" stopOpacity="0.15" />
                        <stop stopColor="#FFFFFF" stopOpacity="0.05" />
                    </linearGradient>
                    <linearGradient id="cloudGrad2" x1="30" y1="100" x2="160" y2="190" gradientUnits="userSpaceOnUse">
                        <stop stopColor="#FFFFFF" stopOpacity="0.08" />
                        <stop stopColor="#FACC15" stopOpacity="0.04" />
                    </linearGradient>
                </defs>
            </svg>

            {/* Main Stage Illustration */}
            <div className="relative w-full max-w-[440px] aspect-[4/5] flex items-center justify-center">

                {/* Floating Checkmark Speech Bubble */}
                <div className="absolute top-8 sm:top-12 left-4 sm:left-6 z-30 animate-bounce duration-1000">
                    <div className="relative bg-white text-black p-3 sm:p-3.5 rounded-2xl shadow-2xl shadow-yellow-400/10 flex items-center justify-center">
                        <svg className="w-5 h-5 sm:w-6 sm:h-6 text-yellow-500 stroke-[3.5]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                        {/* Bubble tail */}
                        <div className="absolute -bottom-2 left-4 w-3.5 h-3.5 bg-white rotate-45" />
                    </div>
                </div>

                {/* Floating 3D Padlock (Right of phone) */}
                <div className="absolute top-28 sm:top-32 right-1 sm:right-3 z-30">
                    <div className="relative flex flex-col items-center">
                        {/* Shackle */}
                        <div className="w-10 h-12 border-[4px] border-white/90 rounded-t-full -mb-2.5 bg-transparent shadow-lg" />
                        {/* Body */}
                        <div className="w-14 h-16 sm:w-16 sm:h-18 bg-gradient-to-b from-white to-gray-200 rounded-2xl shadow-2xl p-2.5 flex flex-col items-center justify-center border border-white">
                            {/* Keyhole */}
                            <div className="w-3 h-3 bg-yellow-500 rounded-full" />
                            <div className="w-1.5 h-3 bg-yellow-500 -mt-1 rounded-b-xs" />
                        </div>
                    </div>
                </div>

                {/* Smartphone Mockup */}
                <div className="absolute top-6 sm:top-8 right-8 sm:right-12 z-10 w-[210px] sm:w-[235px] h-[390px] sm:h-[440px] bg-[#0c0c0e] rounded-[2.6rem] border-[7px] border-[#252528] shadow-2xl shadow-black overflow-hidden flex flex-col justify-between rotate-[-4deg] transition-transform duration-500 hover:rotate-0">
                    {/* Screen glare overlay */}
                    <div className="absolute inset-0 bg-gradient-to-tr from-yellow-400/5 via-transparent to-white/10 pointer-events-none z-30" />

                    {/* Top Notch & Phone Status Bar */}
                    <div className="relative pt-2 pb-1 px-4 flex items-center justify-between text-[8px] text-gray-400 z-20 bg-[#090909]">
                        <span className="font-semibold text-white text-[8px]">9:41</span>
                        {/* Dynamic camera pill */}
                        <div className="w-12 h-3 bg-black rounded-full border border-white/10 flex items-center justify-end px-1.5">
                            <div className="w-1.5 h-1.5 rounded-full bg-[#18181b]" />
                        </div>
                        <div className="flex items-center gap-1 text-[7px]">
                            <span>5G</span>
                            <div className="w-3.5 h-1.5 border border-white/60 rounded-xs p-0.5">
                                <div className="w-full h-full bg-white rounded-2xs" />
                            </div>
                        </div>
                    </div>

                    {/* Phone Screen: Mini CineCircle Homepage View */}
                    <div className="flex-1 bg-[#090909] text-white overflow-hidden flex flex-col justify-between p-2.5 space-y-2 z-10 select-none">
                        {/* Mini Navbar */}
                        <div className="flex items-center justify-between px-0.5 pt-0.5">
                            <div className="flex items-center gap-1">
                                <div className="w-3.5 h-3.5 rounded-md bg-yellow-400 flex items-center justify-center text-black font-black text-[8px]">
                                    🎬
                                </div>
                                <span className="font-extrabold text-[10px] tracking-tight text-white">
                                    Cine<span className="text-yellow-400">Circle</span>
                                </span>
                            </div>
                            <div className="flex items-center gap-1">
                                <div className="w-4 h-4 rounded-full bg-white/10 flex items-center justify-center text-[7px] text-gray-300">
                                    🔍
                                </div>
                                <div className="w-4 h-4 rounded-full bg-yellow-400/20 text-yellow-400 flex items-center justify-center text-[8px] font-bold">
                                    ●
                                </div>
                            </div>
                        </div>

                        {/* Mini Hero Section Banner */}
                        <div className="relative w-full h-24 sm:h-28 rounded-xl overflow-hidden bg-neutral-900 border border-white/10 shadow-md">
                            {/* Backdrop image */}
                            <img
                                src="https://image.tmdb.org/t/p/w500/cfT29Im5VDvjE0RpyKOSdCKZal7.jpg"
                                onError={(e) => {
                                    e.target.src = "https://wsrv.nl/?url=https://image.tmdb.org/t/p/w500/cfT29Im5VDvjE0RpyKOSdCKZal7.jpg";
                                }}
                                alt="Featured Movie"
                                className="w-full h-full object-cover"
                            />
                            {/* Cinematic Overlays */}
                            <div className="absolute inset-0 bg-gradient-to-t from-[#090909] via-[#090909]/60 to-transparent" />
                            <div className="absolute inset-0 bg-gradient-to-r from-[#090909]/80 to-transparent" />

                            {/* Content */}
                            <div className="absolute bottom-2 left-2 right-2 space-y-1">
                                <div className="flex items-center gap-1">
                                    <span className="bg-yellow-400 text-black font-extrabold text-[7px] px-1 py-0.2 rounded">
                                        FEATURED
                                    </span>
                                    <span className="text-yellow-400 text-[8px] font-bold">
                                        ⭐ 8.5
                                    </span>
                                </div>
                                <h4 className="text-[10px] font-black leading-tight text-white drop-shadow truncate">
                                    The Dark Knight
                                </h4>
                                <div className="inline-flex items-center gap-1 bg-yellow-400 text-black px-2 py-0.5 rounded-full text-[7px] font-extrabold shadow">
                                    <span>▶ Watch Trailer</span>
                                </div>
                            </div>
                        </div>

                        {/* Mini Trending Row */}
                        <div>
                            <div className="flex items-center justify-between px-0.5 mb-1.5">
                                <span className="text-[9px] font-bold text-white flex items-center gap-0.5">
                                    🔥 Trending Today
                                </span>
                                <span className="text-[7px] text-yellow-400 font-semibold">
                                    View All
                                </span>
                            </div>

                            {/* 3 Mini Movie Poster Cards */}
                            <div className="grid grid-cols-3 gap-1.5">
                                {/* Card 1: The Dark Knight */}
                                <div className="rounded-lg overflow-hidden border border-white/10 bg-[#141414] aspect-[2/3] relative shadow">
                                    <img
                                        src="https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg"
                                        onError={(e) => {
                                            e.target.src = "https://wsrv.nl/?url=https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg";
                                        }}
                                        alt="The Dark Knight"
                                        className="w-full h-full object-cover"
                                    />
                                    <div className="absolute bottom-0 inset-x-0 bg-black/80 px-1 py-0.5 text-[6px] text-yellow-400 font-bold flex items-center justify-between">
                                        <span>⭐ 8.5</span>
                                    </div>
                                </div>

                                {/* Card 2: Interstellar */}
                                <div className="rounded-lg overflow-hidden border border-white/10 bg-[#141414] aspect-[2/3] relative shadow">
                                    <img
                                        src="https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg"
                                        onError={(e) => {
                                            e.target.src = "https://wsrv.nl/?url=https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg";
                                        }}
                                        alt="Interstellar"
                                        className="w-full h-full object-cover"
                                    />
                                    <div className="absolute bottom-0 inset-x-0 bg-black/80 px-1 py-0.5 text-[6px] text-yellow-400 font-bold flex items-center justify-between">
                                        <span>⭐ 8.7</span>
                                    </div>
                                </div>

                                {/* Card 3: Inception */}
                                <div className="rounded-lg overflow-hidden border border-white/10 bg-[#141414] aspect-[2/3] relative shadow">
                                    <img
                                        src="https://image.tmdb.org/t/p/w500/oYuLEt3zVCKq57qu2F8dT7NIa6f.jpg"
                                        onError={(e) => {
                                            e.target.src = "https://wsrv.nl/?url=https://image.tmdb.org/t/p/w500/oYuLEt3zVCKq57qu2F8dT7NIa6f.jpg";
                                        }}
                                        alt="Inception"
                                        className="w-full h-full object-cover"
                                    />
                                    <div className="absolute bottom-0 inset-x-0 bg-black/80 px-1 py-0.5 text-[6px] text-yellow-400 font-bold flex items-center justify-between">
                                        <span>⭐ 8.4</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Mini Bottom Tab Bar */}
                        <div className="pt-1 border-t border-white/10 flex items-center justify-around text-[9px] text-gray-500">
                            <div className="flex flex-col items-center text-yellow-400 font-bold">
                                <span className="text-[9px]">🏠</span>
                                <span className="text-[6px]">Home</span>
                            </div>
                            <div className="flex flex-col items-center">
                                <span className="text-[9px]">🧭</span>
                                <span className="text-[6px]">Explore</span>
                            </div>
                            <div className="flex flex-col items-center">
                                <span className="text-[9px]">📑</span>
                                <span className="text-[6px]">Watchlist</span>
                            </div>
                            <div className="flex flex-col items-center">
                                <span className="text-[9px]">👤</span>
                                <span className="text-[6px]">Profile</span>
                            </div>
                        </div>
                    </div>

                    {/* Bottom Home Indicator */}
                    <div className="w-16 h-1 bg-white/20 rounded-full mx-auto my-1 z-20" />
                </div>

                {/* Character Illustration (Standing & Interacting) */}
                <div className="absolute bottom-2 left-4 sm:left-8 z-20 w-[185px] sm:w-[215px] pointer-events-none">
                    <svg viewBox="0 0 200 300" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto drop-shadow-2xl">
                        {/* Shadow beneath character */}
                        <ellipse cx="95" cy="285" rx="50" ry="12" fill="#000000" fillOpacity="0.4" />

                        {/* Legs & Pants (White Trousers) */}
                        {/* Left leg */}
                        <path d="M78 170L70 245L88 250L98 175Z" fill="#F8FAFC" />
                        {/* Right leg (reaching forward) */}
                        <path d="M96 172L125 240L145 235L112 168Z" fill="#E2E8F0" />

                        {/* Shoes (Dark Sneakers with Yellow Accent) */}
                        {/* Left shoe */}
                        <path d="M66 244C66 244 60 252 64 258C68 263 88 262 90 255L86 246L66 244Z" fill="#1E293B" />
                        <path d="M64 256C68 260 84 259 88 253" stroke="#FACC15" strokeWidth="2" strokeLinecap="round" />
                        {/* Right shoe */}
                        <path d="M124 238L144 233L152 245C154 250 148 255 138 253C130 251 122 244 124 238Z" fill="#1E293B" />
                        <path d="M136 248L148 243" stroke="#FACC15" strokeWidth="2" strokeLinecap="round" />

                        {/* Backpack */}
                        <path d="M62 135C58 145 54 165 62 178C70 190 82 188 84 182L76 138L62 135Z" fill="#0F172A" />

                        {/* Torso & Yellow Jacket (#FACC15 Signature) */}
                        <path d="M74 115C74 115 88 110 106 112C118 114 124 122 122 132L115 174C115 174 98 180 82 174L74 115Z" fill="#FACC15" />
                        {/* Collar & Zipper line */}
                        <path d="M96 113L96 174" stroke="#CA8A04" strokeWidth="2" strokeLinecap="round" />
                        <path d="M88 114L96 122L104 114" fill="#0F172A" />

                        {/* Left Arm */}
                        <path d="M74 118L66 148L74 154L82 126Z" fill="#EAB308" />

                        {/* Right Arm (Extended towards the phone homepage) */}
                        <path d="M116 120L148 132L162 128L130 114Z" fill="#FACC15" />
                        {/* Hand & Pointing Finger */}
                        <path d="M160 127L172 125C175 124 176 121 174 119C172 117 169 118 166 121L158 123Z" fill="#FDBA74" />
                        <path d="M152 124L162 123L160 131L150 128Z" fill="#FED7AA" />

                        {/* Head & Neck */}
                        <path d="M92 100L92 115L102 115L102 100Z" fill="#FDBA74" />
                        <circle cx="98" cy="94" r="14" fill="#FDBA74" />
                        {/* Hair (Modern dark crop) */}
                        <path d="M84 94C84 82 92 78 102 78C112 78 115 84 114 92C110 92 106 88 98 88C90 88 88 96 84 94Z" fill="#0F172A" />
                        <path d="M86 92L88 98L92 98L92 92Z" fill="#0F172A" />
                    </svg>
                </div>
            </div>
        </div>
    );
};

export default AuthIllustration;
