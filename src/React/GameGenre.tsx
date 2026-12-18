
import React from "react";

const genres = [
  { name: "Simulation", color: "#57D6B0" },
  { name: "Open World", color: "#A6A6A6" },
  { name: "Casual", color: "#F18EAA" },
  { name: "Hypercasual", color: "#FF9B63" },
  { name: "Puzzle", color: "#9B7BFF" },
  { name: "Action", color: "#FF866B" },
  { name: "Shooting", color: "#659BFF" },
  { name: "Racing", color: "#F5C66B" },
  { name: "Role Playing", color: "#E68CFF" },
];

export default function GameGenre() {
  return (
    <section className="game-genres">

      {/* SCROLLING GENRES */}
      <div className="game-genres-viewport">

        <div className="game-genres-track">

          {[0, 1].map((group) => (
            <div
              className="game-genres-group"
              key={group}
              aria-hidden={group === 1 ? "true" : "false"}
            >
              {genres.map((genre) => (
                <div className="game-genre-item" key={genre.name}>

                  <span
                    className="game-genre-name"
                    style={{ "--genre-color": genre.color } as React.CSSProperties}
                  >
                    {genre.name}
                  </span>

                  <span className="game-genre-separator">
                    ✳
                  </span>

                </div>
              ))}
            </div>
          ))}

        </div>

      </div>

      <style>{`
        .game-genres {
          position: relative;
          width: 100%;
          margin-top: 42px;
          padding: 24px 0;
          overflow: hidden;
          border-top: 1px solid #ffffff10;
          border-bottom: 1px solid #ffffff10;
        }

        /* HEADING */

        .game-genres-heading {
          display: flex;
          align-items: center;
          gap: 9px;
          margin-bottom: 10px;
          color: #a476ff;
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 0.25em;
          text-transform: uppercase;
        }

        .game-genres-indicator {
          width: 7px;
          height: 7px;
          flex-shrink: 0;
          border-radius: 50%;
          background: #a476ff;
          box-shadow: 0 0 10px rgba(164,118,255,0.5);
        }

        /* EDGE GRADIENTS */

        .game-genres-viewport {
          position: relative;
          width: 100%;
          overflow: hidden;
          padding: 12px 0;

          mask-image: linear-gradient(
            to right,
            transparent,
            black 8%,
            black 92%,
            transparent
          );

          -webkit-mask-image: linear-gradient(
            to right,
            transparent,
            black 8%,
            black 92%,
            transparent
          );
        }

        /* INFINITE TRACK */

        .game-genres-track {
          display: flex;
          width: max-content;
          will-change: transform;
          animation: gameGenresScroll 60s linear infinite;
        }

        .game-genres-group {
          display: flex;
          align-items: center;
          flex-shrink: 0;
        }

        /* GENRE ITEMS */

        .game-genre-item {
          display: flex;
          align-items: center;
          flex-shrink: 0;
        }

        .game-genre-name {
          display: inline-block;
          padding: 0;
          color: var(--genre-color);
          opacity: 0.85;
          white-space: nowrap;
          font-size: 18px;
          font-weight: 800;
          letter-spacing: -0.025em;
          transition: all 300ms ease;
          cursor: default;
        }

        .game-genre-item:hover .game-genre-name {
          opacity: 1;
          filter: brightness(1.2);
          transform: scale(1.1);
        }

        .game-genre-separator {
          color: #777777;
          font-size: 20px;
          font-weight: 700;
          opacity: 0.6;
          user-select: none;
          margin: 0 48px;
        }

        /* ANIMATION */

        @keyframes gameGenresScroll {
          0% {
            transform: translate3d(0, 0, 0);
          }

          100% {
            transform: translate3d(-50%, 0, 0);
          }
        }

        .game-genres-viewport:hover .game-genres-track {
          animation-play-state: paused;
        }

        /* DESKTOP */

        @media (min-width: 768px) {
          .game-genres-track {
            animation-duration: 50s;
          }

          .game-genre-name {
            font-size: 20px;
          }

          .game-genre-separator {
            margin: 0 64px;
          }
        }

        /* MOBILE */

        @media (max-width: 767px) {
          .game-genres {
            margin-top: 32px;
            padding: 20px 0;
          }

          .game-genres-track {
            animation-duration: 60s;
          }

          .game-genre-name {
            font-size: 16px;
          }

          .game-genre-separator {
            font-size: 18px;
            margin: 0 30px;
          }
        }

        /* ACCESSIBILITY */

        @media (prefers-reduced-motion: reduce) {
          .game-genres-track {
            animation: none;
          }

          .game-genres-group[aria-hidden="true"] {
            display: none;
          }
        }
      `}</style>

    </section>
  );
}
