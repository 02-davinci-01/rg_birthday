"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const BALLOON_COLORS = [
  "#c44d4d",
  "#c8862a",
  "#6b8e6b",
  "#8e3a4f",
  "#e89a8c",
  "#7faec5",
  "#d6b25a",
];

export default function Home() {
  const [opened, setOpened] = useState(false);
  const [openCount, setOpenCount] = useState(0);

  const handleClick = () => {
    setOpened((o) => {
      if (!o) setOpenCount((c) => c + 1);
      return !o;
    });
  };

  return (
    <main className="relative z-10 min-h-dvh w-full flex flex-col items-center justify-center px-5 py-8 sm:py-12 overflow-hidden">
      <DriftingBackground />
      <Balloons key={openCount} active={opened} />
      <CornerDoodles />

      <motion.h1
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: "easeOut" }}
        className="relative z-10 text-center text-xl sm:text-2xl text-[var(--color-ink-soft)]"
      >
        to my eternal bully
      </motion.h1>

      <button
        type="button"
        onClick={handleClick}
        aria-label={opened ? "tie the bow back" : "untie the bow"}
        className="relative z-10 my-3 sm:my-6 rounded-3xl outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-ribbon)]/60 focus-visible:ring-offset-4 focus-visible:ring-offset-[var(--color-paper)] active:scale-[0.99] transition-transform"
      >
        <BookStack opened={opened} />
      </button>

      <div className="relative z-10 min-h-[200px] sm:min-h-[220px] w-full max-w-[440px] flex items-start justify-center">
        <AnimatePresence mode="wait">
          {!opened ? (
            <motion.div
              key="hint"
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="text-center text-base sm:text-lg text-[var(--color-ink-soft)]/70"
            >
              <ArrowDoodle className="mx-auto mb-1 h-7 w-7 -rotate-12" />
              tap the bow
            </motion.div>
          ) : (
            <Note key="note" onReset={() => setOpened(false)} />
          )}
        </AnimatePresence>
      </div>
    </main>
  );
}

/* ──────────────────────────────────────────────────────────────
   The book stack & bow
   ────────────────────────────────────────────────────────────── */

function BookStack({ opened }: { opened: boolean }) {
  return (
    <svg
      viewBox="0 0 340 360"
      width="320"
      height="338"
      className="block max-w-[88vw] h-auto drop-shadow-[0_10px_18px_rgba(80,40,10,0.18)] select-none"
      role="img"
      aria-hidden
    >
      <ellipse
        cx="170"
        cy="304"
        rx="120"
        ry="6"
        fill="#2b2118"
        opacity="0.12"
      />

      {/* ── BOOK 1 (bottom — sage) ── */}
      <motion.g
        animate={
          opened
            ? { rotate: -4.5, x: -4, y: 2 }
            : { rotate: -1.8, x: 0, y: 0 }
        }
        transition={{
          type: "spring",
          stiffness: 140,
          damping: 9,
          delay: 0.2,
        }}
        style={{ originX: "170px", originY: "278px" }}
      >
        <Book
          x={50}
          y={250}
          w={240}
          h={50}
          cover="var(--color-sage)"
          accent="#4f6f4f"
        />
      </motion.g>

      {/* ── BOOK 2 (middle — mustard) ── */}
      <motion.g
        animate={
          opened ? { rotate: 2.5, x: 5, y: -2 } : { rotate: 0.8, x: 0, y: 0 }
        }
        transition={{
          type: "spring",
          stiffness: 140,
          damping: 9,
          delay: 0.32,
        }}
        style={{ originX: "170px", originY: "228px" }}
      >
        <Book
          x={60}
          y={200}
          w={220}
          h={50}
          cover="var(--color-mustard)"
          accent="#a06917"
        />
      </motion.g>

      {/* ── BOOK 3 (top — burgundy) ── */}
      <motion.g
        animate={
          opened
            ? { rotate: -3.2, x: -3, y: -3 }
            : { rotate: -0.6, x: 0, y: 0 }
        }
        transition={{
          type: "spring",
          stiffness: 140,
          damping: 9,
          delay: 0.44,
        }}
        style={{ originX: "170px", originY: "178px" }}
      >
        <Book
          x={70}
          y={150}
          w={200}
          h={50}
          cover="var(--color-burgundy)"
          accent="#5e2435"
        />
      </motion.g>

      {/* ── RIBBON — vertical band over the stack (slides up & out) ── */}
      <motion.g
        animate={
          opened
            ? { opacity: 0, y: -34, scaleY: 0.7 }
            : { opacity: 1, y: 0, scaleY: 1 }
        }
        transition={{ duration: 0.5, ease: "easeIn" }}
        style={{ originX: "168px", originY: "300px" }}
      >
        <rect
          x="158"
          y="142"
          width="20"
          height="158"
          fill="var(--color-ribbon)"
          stroke="var(--color-ink)"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <line
          x1="163"
          y1="148"
          x2="163"
          y2="296"
          stroke="#fff"
          strokeOpacity="0.35"
          strokeWidth="1.6"
        />
      </motion.g>

      {/* ── BOW — flies up & rotates away ── */}
      <motion.g
        animate={
          opened
            ? { opacity: 0, scale: 1.25, y: -90, rotate: -22 }
            : { opacity: 1, scale: 1, y: 0, rotate: 0 }
        }
        transition={{
          duration: 0.6,
          ease: opened ? "easeIn" : "easeOut",
        }}
        style={{ originX: "168px", originY: "120px" }}
      >
        {/* tails */}
        <path
          d="M 162 130 C 156 150, 142 158, 132 174 L 148 178 C 152 162, 162 150, 168 138 Z"
          fill="var(--color-ribbon)"
          stroke="var(--color-ink)"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <path
          d="M 174 130 C 180 150, 194 158, 204 174 L 188 178 C 184 162, 174 150, 168 138 Z"
          fill="var(--color-ribbon)"
          stroke="var(--color-ink)"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />

        {/* loops */}
        <path
          d="M 162 118 C 130 92, 100 96, 108 122 C 114 142, 148 142, 162 130 Z"
          fill="var(--color-ribbon)"
          stroke="var(--color-ink)"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <path
          d="M 174 118 C 206 92, 236 96, 228 122 C 222 142, 188 142, 174 130 Z"
          fill="var(--color-ribbon)"
          stroke="var(--color-ink)"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />

        {/* knot */}
        <rect
          x="158"
          y="116"
          width="20"
          height="22"
          rx="3"
          fill="var(--color-ribbon)"
          stroke="var(--color-ink)"
          strokeWidth="1.8"
        />
        <line
          x1="163"
          y1="120"
          x2="163"
          y2="134"
          stroke="#fff"
          strokeOpacity="0.4"
          strokeWidth="1.4"
        />

        {/* tag */}
        <g>
          <line
            x1="178"
            y1="128"
            x2="222"
            y2="146"
            stroke="var(--color-ink)"
            strokeWidth="1"
          />
          <g transform="translate(214 134) rotate(14)">
            <path
              d="M 0 0 L 56 0 L 64 10 L 56 20 L 0 20 Z"
              fill="var(--color-cream)"
              stroke="var(--color-ink)"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            <circle cx="56" cy="10" r="2.4" fill="var(--color-ink)" />
            <text
              x="6"
              y="14"
              fontFamily="var(--font-caveat), cursive"
              fontSize="13"
              fill="var(--color-ink)"
            >
              to: rg
            </text>
          </g>
        </g>

        {!opened && (
          <motion.circle
            cx="168"
            cy="120"
            r="42"
            fill="none"
            stroke="var(--color-ribbon)"
            strokeWidth="1.4"
            strokeOpacity="0.5"
            initial={{ scale: 0.9, opacity: 0.5 }}
            animate={{ scale: 1.25, opacity: 0 }}
            transition={{
              duration: 1.8,
              repeat: Infinity,
              ease: "easeOut",
            }}
            style={{ transformOrigin: "168px 120px" }}
          />
        )}
      </motion.g>

      {/* tiny sketch doodles around the stack */}
      <g opacity="0.7">
        <text
          x="22"
          y="86"
          fontFamily="var(--font-caveat), cursive"
          fontSize="22"
          fill="var(--color-ribbon)"
        >
          ♥
        </text>
        <text
          x="296"
          y="78"
          fontFamily="var(--font-caveat), cursive"
          fontSize="20"
          fill="var(--color-ink)"
        >
          ✦
        </text>
        <text
          x="20"
          y="280"
          fontFamily="var(--font-caveat), cursive"
          fontSize="16"
          fill="var(--color-ink)"
        >
          ✿
        </text>
      </g>
    </svg>
  );
}

function Book({
  x,
  y,
  w,
  h,
  cover,
  accent,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  cover: string;
  accent: string;
}) {
  const stripeY = y + h - 12;
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx="3"
        fill={cover}
        stroke="var(--color-ink)"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <rect x={x} y={stripeY - 2} width={w} height={3} fill={accent} />
      <rect
        x={x + 1}
        y={stripeY + 1}
        width={w - 2}
        height={11}
        fill="var(--color-cream)"
      />
      <line
        x1={x + 6}
        y1={stripeY + 5}
        x2={x + w - 6}
        y2={stripeY + 5}
        stroke="var(--color-ink)"
        strokeOpacity="0.35"
        strokeWidth="0.6"
      />
      <line
        x1={x + 6}
        y1={stripeY + 9}
        x2={x + w - 6}
        y2={stripeY + 9}
        stroke="var(--color-ink)"
        strokeOpacity="0.35"
        strokeWidth="0.6"
      />
      <path
        d={`M ${x + 22} ${y + 18} q 6 -4 14 0 t 14 0 t 14 0 t 14 0`}
        fill="none"
        stroke="#fff"
        strokeOpacity="0.55"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d={`M ${x + 22} ${y + 28} q 6 -4 14 0 t 14 0 t 14 0`}
        fill="none"
        stroke="#fff"
        strokeOpacity="0.4"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </g>
  );
}

/* ──────────────────────────────────────────────────────────────
   Balloons — released on tap
   ────────────────────────────────────────────────────────────── */

type BalloonSpec = {
  id: number;
  leftPct: number;
  startBottomPct: number;
  swayDx: number;
  delay: number;
  duration: number;
  size: number;
  color: string;
  rotate: number;
};

function Balloons({ active }: { active: boolean }) {
  const balloons = useMemo<BalloonSpec[]>(() => {
    return Array.from({ length: 16 }, (_, i) => ({
      id: i,
      leftPct: 12 + Math.random() * 76,
      startBottomPct: 20 + Math.random() * 18,
      swayDx: (Math.random() - 0.5) * 90,
      delay: Math.random() * 0.55,
      duration: 4.2 + Math.random() * 3.4,
      size: 28 + Math.random() * 16,
      color: BALLOON_COLORS[i % BALLOON_COLORS.length],
      rotate: (Math.random() - 0.5) * 24,
    }));
  }, []);

  if (!active) return null;

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[5] overflow-hidden"
    >
      {balloons.map((b) => (
        <motion.div
          key={b.id}
          className="absolute"
          style={{
            left: `${b.leftPct}%`,
            bottom: `${b.startBottomPct}%`,
            transform: "translateX(-50%)",
          }}
          initial={{ y: 40, x: 0, opacity: 0, scale: 0.4, rotate: 0 }}
          animate={{
            y: "-130vh",
            x: [0, b.swayDx, -b.swayDx * 0.4, b.swayDx * 0.6],
            opacity: [0, 1, 1, 1, 0.85],
            scale: [0.4, 1.05, 1],
            rotate: [0, b.rotate],
          }}
          transition={{
            duration: b.duration,
            delay: b.delay,
            ease: "easeOut",
            opacity: {
              duration: b.duration,
              delay: b.delay,
              times: [0, 0.06, 0.5, 0.85, 1],
            },
            scale: {
              duration: 0.55,
              delay: b.delay,
              ease: "easeOut",
            },
            x: {
              duration: b.duration,
              delay: b.delay,
              ease: "easeInOut",
              times: [0, 0.35, 0.7, 1],
            },
          }}
        >
          <BalloonSVG color={b.color} size={b.size} />
        </motion.div>
      ))}
    </div>
  );
}

function BalloonSVG({ color, size }: { color: string; size: number }) {
  return (
    <svg
      width={size}
      height={size * 1.65}
      viewBox="0 0 40 66"
      className="overflow-visible drop-shadow-[0_4px_6px_rgba(80,40,10,0.15)]"
    >
      <ellipse
        cx="20"
        cy="22"
        rx="16"
        ry="20"
        fill={color}
        stroke="#2b2118"
        strokeWidth="1.4"
      />
      <ellipse
        cx="14"
        cy="14"
        rx="3"
        ry="6"
        fill="#fff"
        opacity="0.45"
      />
      <path
        d="M 16 41 L 24 41 L 20 47 Z"
        fill={color}
        stroke="#2b2118"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path
        d="M 20 47 q -3 4 0 8 t 0 8 t 0 4"
        fill="none"
        stroke="#2b2118"
        strokeWidth="0.9"
        strokeLinecap="round"
      />
    </svg>
  );
}

/* ──────────────────────────────────────────────────────────────
   The note revealed after untying
   ────────────────────────────────────────────────────────────── */

function Note({ onReset }: { onReset: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.6, delay: 0.7 }}
      className="w-full text-center font-[family-name:var(--font-caveat)] text-[var(--color-ink)] leading-[1.3]"
    >
      <motion.p
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.85 }}
        className="text-2xl sm:text-3xl"
      >
        HBD{" "}
        <span className="text-[var(--color-ribbon)] font-medium">
          @RomaGhosh
        </span>
        ,
      </motion.p>
      <motion.p
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 1.0 }}
        className="text-xl sm:text-2xl mt-1 text-[var(--color-ink)]/85"
      >
        Aj kal toh logon pe milne ka hei time nhi h{" "}
        <span className="opacity-70">-.-</span>
      </motion.p>
      <motion.p
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 1.25 }}
        className="text-xl sm:text-2xl mt-4"
      >
        Me has bow-tied books,
        <br />
        for when you come back.
      </motion.p>
      <motion.p
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 1.5 }}
        className="text-xl sm:text-2xl mt-2"
      >
        Thank you for existing{" "}
        <span className="text-[var(--color-ribbon)]">:)</span>
      </motion.p>
      <motion.button
        type="button"
        onClick={onReset}
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.55 }}
        transition={{ delay: 1.85 }}
        className="mt-5 text-xs sm:text-sm font-[family-name:var(--font-patrick)] text-[var(--color-ink-soft)] hover:opacity-100 underline underline-offset-4 decoration-dotted"
      >
        ↻ tie it back
      </motion.button>
    </motion.div>
  );
}

/* ──────────────────────────────────────────────────────────────
   Drifting background — a few soft shapes that gently float
   ────────────────────────────────────────────────────────────── */

type Drift = {
  id: number;
  char: string;
  leftPct: number;
  topPct: number;
  size: number;
  color: string;
  duration: number;
  delay: number;
  driftX: number;
  driftY: number;
  rotate: number;
};

function DriftingBackground() {
  const items = useMemo<Drift[]>(() => {
    const chars = ["♥", "✦", "✿", "✧", "·"];
    const palette = [
      "rgba(196, 77, 77, 0.35)",
      "rgba(90, 72, 54, 0.28)",
      "rgba(200, 134, 42, 0.32)",
      "rgba(107, 142, 107, 0.32)",
    ];
    return Array.from({ length: 12 }, (_, i) => ({
      id: i,
      char: chars[i % chars.length],
      leftPct: Math.random() * 100,
      topPct: Math.random() * 100,
      size: 12 + Math.random() * 18,
      color: palette[i % palette.length],
      duration: 14 + Math.random() * 14,
      delay: Math.random() * 6,
      driftX: (Math.random() - 0.5) * 60,
      driftY: -20 - Math.random() * 30,
      rotate: (Math.random() - 0.5) * 30,
    }));
  }, []);

  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
    >
      {items.map((it) => (
        <motion.span
          key={it.id}
          className="absolute font-[family-name:var(--font-caveat)] select-none"
          style={{
            left: `${it.leftPct}%`,
            top: `${it.topPct}%`,
            color: it.color,
            fontSize: it.size,
          }}
          animate={{
            x: [0, it.driftX, -it.driftX * 0.5, 0],
            y: [0, it.driftY, it.driftY * 0.4, 0],
            rotate: [0, it.rotate, -it.rotate * 0.6, 0],
            opacity: [0.4, 0.85, 0.5, 0.4],
          }}
          transition={{
            duration: it.duration,
            delay: it.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          {it.char}
        </motion.span>
      ))}
    </div>
  );
}

/* ──────────────────────────────────────────────────────────────
   Decorative bits
   ────────────────────────────────────────────────────────────── */

function CornerDoodles() {
  return (
    <>
      <svg
        aria-hidden
        className="pointer-events-none absolute top-4 left-4 sm:top-6 sm:left-6 w-16 h-16 sm:w-20 sm:h-20 opacity-50"
        viewBox="0 0 80 80"
      >
        <path
          d="M 10 60 q 10 -30 30 -30 t 30 30"
          fill="none"
          stroke="var(--color-ink-soft)"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeDasharray="2 4"
        />
        <text
          x="50"
          y="22"
          fontFamily="var(--font-caveat), cursive"
          fontSize="20"
          fill="var(--color-ribbon)"
        >
          ✦
        </text>
      </svg>
      <svg
        aria-hidden
        className="pointer-events-none absolute bottom-4 right-4 sm:bottom-6 sm:right-6 w-16 h-16 sm:w-20 sm:h-20 opacity-50"
        viewBox="0 0 80 80"
      >
        <path
          d="M 70 20 q -10 30 -30 30 t -30 -30"
          fill="none"
          stroke="var(--color-ink-soft)"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeDasharray="2 4"
        />
        <text
          x="14"
          y="64"
          fontFamily="var(--font-caveat), cursive"
          fontSize="22"
          fill="var(--color-ribbon)"
        >
          ♥
        </text>
      </svg>
    </>
  );
}

function ArrowDoodle({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden>
      <path
        d="M 20 6 C 16 14, 16 22, 20 32"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M 14 24 L 20 32 L 26 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
