"use client";

import { useEffect, useState } from "react";

const START_SECONDS = 1 * 3600 + 24 * 60 + 10;
const frames = ["⏳", "⌛️", "🔆", "✨"];

function clock(total: number) {
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  return [h, m, s].map((n) => String(n).padStart(2, "0")).join(":");
}

/** A small, faithful replica of the timer message the Study Tracker Bot sends in Telegram. */
export function BotDemo() {
  const [seconds, setSeconds] = useState(START_SECONDS);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const id = window.setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => window.clearInterval(id);
  }, []);

  const frame = frames[Math.floor(seconds / 10) % frames.length];

  return (
    <figure className="bot" aria-label="Example of the Study Tracker Bot timer message">
      <div className="bot-head">
        <span className="bot-avatar" aria-hidden>
          ST
        </span>
        <div>
          <p className="bot-name">Study Tracker Bot</p>
          <p className="bot-status">bot</p>
        </div>
      </div>

      <div className="bot-chat">
        <p className="bubble bubble-me">🚀 Start Study</p>
        <div className="bubble bubble-bot">
          <p>
            {frame} <b>Subject:</b> Data Structures
          </p>
          <p>
            ⏱ Time: <code aria-live="off">{clock(seconds)}</code>
          </p>
          <p className="bubble-gap">
            Status: <b>Deep Focus Mode</b> 🧠
          </p>
          <p>
            <i>Keep your phone away and do your best!</i>
          </p>
          <span className="bubble-button">🛑 Stop Session</span>
        </div>
      </div>
      <figcaption className="bot-caption">The live timer message from my bot, reproduced here.</figcaption>
    </figure>
  );
}
