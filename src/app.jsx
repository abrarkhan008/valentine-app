import { useState } from "react";
import { Heart, Sparkles } from "lucide-react";

export default function ValentineProposal() {
  const [showLovePage, setShowLovePage] = useState(false);
  const [noButtonPosition, setNoButtonPosition] = useState({
    top: "65%",
    left: "60%",
  });

  // Move NO button randomly (mobile + desktop)
  const moveNoButton = () => {
    const randomTop = Math.random() * 70 + 10;
    const randomLeft = Math.random() * 80 + 10;
    setNoButtonPosition({
      top: `${randomTop}%`,
      left: `${randomLeft}%`,
    });
  };

  const handleYesClick = () => {
    setShowLovePage(true);
  };

  /* ================= LOVE PAGE ================= */
  if (showLovePage) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-pink-200 via-red-200 to-pink-300 flex items-center justify-center px-4 py-6 overflow-hidden relative">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(15)].map((_, i) => (
            <Heart
              key={i}
              className="absolute text-red-400 opacity-20 animate-float"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              fill="currentColor"
            />
          ))}
        </div>

        <div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-2xl p-6 sm:p-10 max-w-xl w-full text-center relative z-10 border-4 border-pink-300">
          <Sparkles className="text-yellow-500 w-10 h-10 mx-auto mb-4 animate-pulse" />

          <h1 className="text-3xl sm:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-red-500 mb-6">
            I Knew It! 💕
          </h1>

          <img
            src="https://media.tenor.com/gUiu1zyxfzYAAAAi/bear-kiss-bear-kisses.gif"
            alt="Cute bears kissing"
            className="w-32 h-32 sm:w-44 sm:h-44 mx-auto rounded-full border-4 border-pink-400 shadow-lg mb-6"
          />

          <p className="text-xl sm:text-2xl font-semibold text-red-500 mb-4">
            I Love You Always ❤️ — Madam Ji
          </p>

          <div className="bg-gradient-to-r from-pink-100 to-red-100 rounded-2xl p-4 sm:p-6 shadow-inner mb-6">
            <p className="text-lg font-medium">From: Ayub 💐</p>
            <p className="text-lg font-medium">To: Laeba Erum 🌹</p>
          </div>

          <p className="text-base sm:text-lg italic text-gray-600">
            "You are my sunshine, my moonlight, and all my stars in between."
          </p>
        </div>

        <style jsx>{`
          @keyframes float {
            0%,
            100% {
              transform: translateY(0);
            }
            50% {
              transform: translateY(-20px);
            }
          }
          .animate-float {
            animation: float 6s linear infinite;
          }
        `}</style>
      </div>
    );
  }

  /* ================= PROPOSAL PAGE ================= */
  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-300 via-red-300 to-rose-400 flex items-center justify-center px-4 py-6 relative overflow-hidden">
      <div className="bg-white/95 backdrop-blur-sm rounded-3xl shadow-2xl p-6 sm:p-10 max-w-md w-full text-center relative z-10 border-4 border-red-300">
       <img
  src="https://cdn.pixabay.com/photo/2017/01/31/13/14/teddy-bear-2026536_1280.png"
  alt="Cute Teddy Bear"
  className="w-24 h-24 sm:w-32 sm:h-32 mx-auto rounded-full border-4 border-pink-400 shadow-lg mb-4 object-cover bg-pink-50 p-2"
/>


        <h1 className="text-2xl sm:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-600 to-red-600 mb-3">
          Will You Be My Valentine? 💖
        </h1>

        <p className="text-gray-600 mb-6 text-base sm:text-lg">
          I have a question for you, Laeba Erum... 💕
        </p>

        <div className="relative h-40">
          {/* YES BUTTON */}
          <button
            onClick={handleYesClick}
            className="bg-gradient-to-r from-pink-500 to-red-500 text-white font-bold py-3 px-8 sm:py-4 sm:px-12 rounded-full text-lg sm:text-xl shadow-lg absolute top-0 left-1/2 -translate-x-1/2 active:scale-95 transition"
          >
            Yes! 💝
          </button>

          {/* NO BUTTON (PLAYFUL) */}
          <button
            onClick={moveNoButton}
            onTouchStart={moveNoButton}
            className="bg-gray-400 text-white font-bold py-2 px-6 rounded-full text-base shadow-md absolute transition-all duration-300"
            style={{
              top: noButtonPosition.top,
              left: noButtonPosition.left,
              transform: "translate(-50%, -50%)",
            }}
          >
            No 😢
          </button>
        </div>

        <p className="text-xs sm:text-sm text-gray-400 mt-10 italic">
          Hint: The "No" button is shy 😉
        </p>
      </div>
    </div>
  );
}
