
"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowUpRight,
  ArrowDownRight,
  Code2,
  Layers3,
  Globe2,
  Sparkles,
  Smartphone,
  Monitor,
  CheckCircle2,
} from "lucide-react";

const ease = [0.22, 1, 0.36, 1] as const;

const stats = [
  { value: "30+", label: "Projects Created" },
  { value: "1+ Year", label: "Experience" },
  { value: "100%", label: "Client Focused" },
];

const services = [
  "Website Development",
  "UI/UX Design",
  "Business Websites",
  "Responsive Design",
];

const capabilities = [
  { icon: Code2, label: "Development" },
  { icon: Layers3, label: "UI/UX Design" },
  { icon: Globe2, label: "Web Experiences" },
];

// ==========================================
// ANIMATED BACKGROUND WAVES
// ==========================================

function BackgroundWaves() {
  const reduceMotion = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
    >
      {/* Ambient glow */}
      <div className="absolute -right-32 top-0 h-[400px] w-[400px] rounded-full bg-[#F5C99F]/30 blur-[110px]" />

      <div className="absolute -left-32 bottom-0 h-[350px] w-[350px] rounded-full bg-[#B77842]/10 blur-[100px]" />

      {/* Background grid */}
      <div
        className="absolute inset-0 opacity-[0.045]"
        style={{
          backgroundImage:
            "linear-gradient(#B77842 1px, transparent 1px), linear-gradient(90deg, #B77842 1px, transparent 1px)",
          backgroundSize: "55px 55px",
          maskImage:
            "linear-gradient(to bottom, black, transparent)",
        }}
      />

      {/* Animated line waves */}
      <motion.svg
        viewBox="0 0 1440 650"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full"
        animate={
          reduceMotion
            ? undefined
            : { y: [0, -14, 0] }
        }
        transition={{
          duration: 9,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        {Array.from({ length: 14 }, (_, i) => (
          <path
            key={i}
            d={`
              M -100 ${390 + i * 15}
              C 250 ${180 + i * 15},
                450 ${650 + i * 10},
                800 ${360 + i * 12}
              S 1250 ${80 + i * 16},
                1540 ${320 + i * 12}
            `}
            fill="none"
            stroke="#B77842"
            strokeWidth="0.8"
            opacity={0.045 + i * 0.004}
          />
        ))}
      </motion.svg>

      {/* Bottom layered waves */}
      <svg
        viewBox="0 0 1440 180"
        preserveAspectRatio="none"
        className="absolute bottom-0 left-0 h-20 w-full sm:h-28 lg:h-36"
      >
        <motion.path
          fill="#F5C99F"
          opacity="0.13"
          d="M0 80 C280 160 440 10 720 70 S1160 150 1440 30 V180 H0Z"
          animate={
            reduceMotion
              ? undefined
              : {
                  d: [
                    "M0 80 C280 160 440 10 720 70 S1160 150 1440 30 V180 H0Z",
                    "M0 110 C280 20 440 140 720 90 S1160 20 1440 100 V180 H0Z",
                    "M0 80 C280 160 440 10 720 70 S1160 150 1440 30 V180 H0Z",
                  ],
                }
          }
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        <path
          d="M0 130 C300 60 480 170 760 110 S1200 60 1440 120 V180 H0Z"
          fill="#E8DCCF"
          opacity="0.3"
        />

        <path
          d="M0 150 C350 110 550 180 850 140 S1200 110 1440 150 V180 H0Z"
          fill="#F8F0E7"
        />
      </svg>
    </div>
  );
}

// ==========================================
// CODE TYPING ANIMATION
// ==========================================

function CodeLine({
  x,
  y,
  width,
  color,
  delay,
}: {
  x: number;
  y: number;
  width: number;
  color: string;
  delay: number;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.rect
      x={x}
      y={y}
      width={width}
      height={5}
      rx={2.5}
      fill={color}
      initial={
        reduceMotion
          ? false
          : { scaleX: 0, opacity: 0 }
      }
      animate={{ scaleX: 1, opacity: 1 }}
      style={{
        transformOrigin: `${x}px ${y}px`,
      }}
      transition={{
        duration: reduceMotion ? 0 : 0.45,
        delay: reduceMotion ? 0 : delay,
        ease: "easeOut",
      }}
    />
  );
}

// ==========================================
// LAPTOP & MOBILE ILLUSTRATION
// ==========================================

function LaptopIllustration() {
  const reduceMotion = useReducedMotion();

  return (
    <div className="relative mx-auto w-full max-w-[680px]">
      {/* Device glow */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[70%] w-[80%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#F5C99F]/40 blur-[80px]" />

      {/* Decorative ring */}
      <div className="pointer-events-none absolute left-1/2 top-[46%] aspect-square w-[75%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#B77842]/15" />

      <div className="pointer-events-none absolute left-1/2 top-[46%] aspect-square w-[88%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-[#B77842]/15" />

      <svg
        viewBox="60 35 650 500"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Animated laptop showing website development and responsive mobile preview"
        className="relative z-10 block h-auto w-full"
      >
        <defs>
          <linearGradient
            id="rachix-metal"
            x1="0"
            y1="0"
            x2="0"
            y2="1"
          >
            <stop offset="0%" stopColor="#F8F0E7" />
            <stop offset="48%" stopColor="#C5B9AC" />
            <stop offset="100%" stopColor="#81766B" />
          </linearGradient>

          <linearGradient
            id="rachix-screen"
            x1="0"
            y1="0"
            x2="1"
            y2="1"
          >
            <stop offset="0%" stopColor="#242326" />
            <stop offset="100%" stopColor="#0A0A0D" />
          </linearGradient>

          <linearGradient
            id="rachix-preview"
            x1="0"
            y1="0"
            x2="1"
            y2="1"
          >
            <stop offset="0%" stopColor="#FFFBF7" />
            <stop offset="100%" stopColor="#F8F0E7" />
          </linearGradient>

          <linearGradient
            id="rachix-copper"
            x1="0"
            y1="0"
            x2="1"
            y2="1"
          >
            <stop offset="0%" stopColor="#F5C99F" />
            <stop offset="100%" stopColor="#B77842" />
          </linearGradient>

          <clipPath id="rachix-laptop-clip">
            <rect
              x="147"
              y="91"
              width="371"
              height="244"
              rx="7"
            />
          </clipPath>

          <clipPath id="rachix-phone-clip">
            <rect
              x="558"
              y="211"
              width="118"
              height="239"
              rx="15"
            />
          </clipPath>
        </defs>

        {/* Floor shadow */}
        <ellipse
          cx="365"
          cy="465"
          rx="270"
          ry="20"
          fill="#50351E"
          opacity=".09"
        />

        {/* Laptop opening */}
        <motion.g
          initial={
            reduceMotion ? false : { scaleY: 0.035 }
          }
          animate={{ scaleY: 1 }}
          style={{
            transformOrigin: "332px 352px",
          }}
          transition={{
            duration: reduceMotion ? 0 : 1.2,
            delay: reduceMotion ? 0 : 1.7,
            ease,
          }}
        >
          {/* Laptop frame */}
          <rect
            x="137"
            y="73"
            width="391"
            height="279"
            rx="17"
            fill="url(#rachix-metal)"
            stroke="#B9AA9C"
            strokeWidth="1.5"
          />

          <rect
            x="146"
            y="82"
            width="373"
            height="261"
            rx="10"
            fill="#0A0A0D"
          />

          <circle
            cx="332"
            cy="78"
            r="2"
            fill="#6C625A"
          />

          <g clipPath="url(#rachix-laptop-clip)">
            {/* Code editor */}
            <rect
              x="147"
              y="91"
              width="371"
              height="244"
              fill="url(#rachix-screen)"
            />

            <rect
              x="147"
              y="91"
              width="371"
              height="26"
              fill="#242326"
            />

            <circle cx="163" cy="104" r="4" fill="#D78B7D" />
            <circle cx="177" cy="104" r="4" fill="#F5C99F" />
            <circle cx="191" cy="104" r="4" fill="#B77842" />

            <text
              x="218"
              y="108"
              fill="#E8DCCF"
              fontSize="8"
              fontFamily="monospace"
            >
              rachixstudio / page.tsx
            </text>

            {/* Line numbers */}
            {Array.from({ length: 7 }, (_, i) => (
              <text
                key={i}
                x="164"
                y={143 + i * 20}
                fill="#82786F"
                fontSize="9"
                fontFamily="monospace"
              >
                {i + 1}
              </text>
            ))}

            {/* Typing lines */}
            {[
              { x: 187, w: 172, c: "#F5C99F" },
              { x: 187, w: 235, c: "#D4B49B" },
              { x: 205, w: 135, c: "#B77842" },
              { x: 205, w: 205, c: "#E8DCCF" },
              { x: 205, w: 120, c: "#F5C99F" },
              { x: 187, w: 192, c: "#D4B49B" },
              { x: 187, w: 150, c: "#B77842" },
            ].map((line, i) => (
              <CodeLine
                key={i}
                x={line.x}
                y={138 + i * 20}
                width={line.w}
                color={line.c}
                delay={2.8 + i * 0.22}
              />
            ))}

            {/* Build terminal */}
            <motion.g
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{
                delay: reduceMotion ? 0 : 4.6,
                duration: 0.4,
              }}
            >
              <rect
                x="164"
                y="283"
                width="335"
                height="43"
                rx="5"
                fill="#0A0A0D"
                stroke="#514337"
              />

              <text
                x="177"
                y="299"
                fill="#F5C99F"
                fontSize="9"
                fontFamily="monospace"
              >
                $ npm run build
              </text>

              <text
                x="177"
                y="315"
                fill="#E8DCCF"
                fontSize="8"
                fontFamily="monospace"
              >
                ✓ Compiled successfully
              </text>
            </motion.g>

            {/* Finished website preview */}
            <motion.g
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{
                delay: reduceMotion ? 0 : 5.5,
                duration: reduceMotion ? 0 : 0.8,
              }}
            >
              <rect
                x="147"
                y="91"
                width="371"
                height="244"
                fill="url(#rachix-preview)"
              />

              <rect
                x="147"
                y="91"
                width="371"
                height="26"
                fill="#E8DCCF"
              />

              <circle cx="163" cy="104" r="4" fill="#C98A77" />
              <circle cx="177" cy="104" r="4" fill="#F5C99F" />
              <circle cx="191" cy="104" r="4" fill="#B77842" />

              <text
                x="220"
                y="108"
                fontSize="8"
                fill="#6B5D52"
              >
                yourbusiness.com
              </text>

              {/* Preview navbar */}
              <text
                x="169"
                y="145"
                fontSize="10"
                fontWeight="bold"
                fill="#0A0A0D"
              >
                YOUR BRAND.
              </text>

              {["HOME", "ABOUT", "CONTACT"].map(
                (item, i) => (
                  <text
                    key={item}
                    x={360 + i * 45}
                    y="145"
                    fontSize="7"
                    fill="#6B5D52"
                  >
                    {item}
                  </text>
                )
              )}

              <path
                d="M165 154 H500"
                stroke="#E8DCCF"
                strokeWidth="1"
              />

              {/* Preview heading */}
              <text
                x="169"
                y="194"
                fontSize="28"
                fontWeight="bold"
                fill="#0A0A0D"
                letterSpacing="-1.5"
              >
                Think.
              </text>

              <text
                x="169"
                y="222"
                fontSize="28"
                fontWeight="bold"
                fill="#B77842"
                letterSpacing="-1.5"
              >
                Create.
              </text>

              <text
                x="169"
                y="250"
                fontSize="28"
                fontWeight="bold"
                fill="#0A0A0D"
                letterSpacing="-1.5"
              >
                Grow.
              </text>

              <text
                x="169"
                y="268"
                fontSize="8"
                fill="#6B5D52"
              >
                Digital experiences for modern brands.
              </text>

              <rect
                x="169"
                y="282"
                width="83"
                height="23"
                rx="11.5"
                fill="#0A0A0D"
              />

              <text
                x="183"
                y="297"
                fontSize="8"
                fontWeight="bold"
                fill="#FFFBF7"
              >
                EXPLORE ↗
              </text>

              {/* Abstract premium artwork */}
              <rect
                x="367"
                y="161"
                width="123"
                height="153"
                rx="8"
                fill="url(#rachix-copper)"
              />

              <rect
                x="377"
                y="171"
                width="103"
                height="133"
                rx="5"
                fill="#F8F0E7"
              />

              <circle
                cx="428"
                cy="215"
                r="28"
                fill="#B77842"
                opacity=".75"
              />

              <path
                d="M377 278 Q428 220 480 278 V304 H377Z"
                fill="#E8DCCF"
              />

              <path
                d="M377 293 Q428 255 480 293 V304 H377Z"
                fill="#B77842"
                opacity=".7"
              />
            </motion.g>
          </g>
        </motion.g>

        {/* Laptop keyboard */}
        <motion.g
          initial={
            reduceMotion
              ? false
              : { opacity: 0, y: 8 }
          }
          animate={{ opacity: 1, y: 0 }}
          transition={{
            delay: reduceMotion ? 0 : 2.3,
            duration: 0.5,
          }}
        >
          <path
            d="M137 352 H528 L565 421 Q569 429 553 431 H110 Q94 429 99 420Z"
            fill="url(#rachix-metal)"
            stroke="#A99B8D"
          />

          <path
            d="M161 358 H503 L522 405 H143Z"
            fill="#302D2A"
          />

          {[0, 1, 2].map((row) => (
            <g key={row}>
              {Array.from({ length: 13 }, (_, i) => (
                <rect
                  key={i}
                  x={174 + i * 25 - row * 4}
                  y={363 + row * 11}
                  width="18"
                  height="6"
                  rx="1.5"
                  fill="#B6A99C"
                  opacity=".85"
                />
              ))}
            </g>
          ))}

          <rect
            x="270"
            y="402"
            width="120"
            height="5"
            rx="2.5"
            fill="#C5B9AC"
          />

          <path
            d="M99 420 H565 L551 429 H111Z"
            fill="#81766B"
          />
        </motion.g>

        {/* Mobile device */}
        <motion.g
          initial={
            reduceMotion
              ? false
              : { x: 40, opacity: 0, scale: 0.9 }
          }
          animate={{
            x: 0,
            opacity: 1,
            scale: 1,
          }}
          transition={{
            delay: reduceMotion ? 0 : 6.2,
            duration: reduceMotion ? 0 : 0.8,
            ease,
          }}
        >
          <rect
            x="551"
            y="203"
            width="132"
            height="255"
            rx="23"
            fill="#0A0A0D"
            stroke="#B77842"
            strokeWidth="1.5"
          />

          <rect
            x="558"
            y="211"
            width="118"
            height="239"
            rx="15"
            fill="#FFFBF7"
          />

          <rect
            x="595"
            y="216"
            width="42"
            height="8"
            rx="4"
            fill="#0A0A0D"
          />

          <g clipPath="url(#rachix-phone-clip)">
            <rect
              x="558"
              y="229"
              width="118"
              height="221"
              fill="#FFFBF7"
            />

            <text
              x="568"
              y="250"
              fontSize="8"
              fontWeight="bold"
              fill="#0A0A0D"
            >
              YOUR BRAND.
            </text>

            <path
              d="M568 260 H666"
              stroke="#E8DCCF"
            />

            {["Think.", "Create.", "Grow."].map(
              (item, i) => (
                <text
                  key={item}
                  x="568"
                  y={294 + i * 21}
                  fontSize="19"
                  fontWeight="bold"
                  fill={i === 1 ? "#B77842" : "#0A0A0D"}
                >
                  {item}
                </text>
              )
            )}

            <rect
              x="568"
              y="350"
              width="66"
              height="19"
              rx="9.5"
              fill="#0A0A0D"
            />

            <text
              x="578"
              y="363"
              fontSize="7"
              fontWeight="bold"
              fill="#FFFBF7"
            >
              EXPLORE ↗
            </text>

            <rect
              x="568"
              y="380"
              width="98"
              height="57"
              rx="5"
              fill="url(#rachix-copper)"
            />

            <circle
              cx="617"
              cy="402"
              r="15"
              fill="#F8F0E7"
            />

            <path
              d="M568 435 Q617 395 666 435Z"
              fill="#B77842"
            />
          </g>

          <rect
            x="603"
            y="441"
            width="28"
            height="3"
            rx="1.5"
            fill="#6B5D52"
          />
        </motion.g>

        {/* Success badge */}
        <motion.g
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            delay: reduceMotion ? 0 : 7,
            duration: 0.5,
          }}
        >
          <rect
            x="440"
            y="484"
            width="230"
            height="34"
            rx="17"
            fill="#0A0A0D"
          />

          <circle
            cx="458"
            cy="501"
            r="4.5"
            fill="#F5C99F"
          />

          <text
            x="471"
            y="505"
            fontSize="10"
            fontWeight="600"
            fill="#FFFBF7"
          >
            Responsive. Ready. Live.
          </text>
        </motion.g>
      </svg>

      {/* Floating code badge */}
      <motion.div
        animate={
          reduceMotion
            ? undefined
            : { y: [0, -8, 0] }
        }
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute left-0 top-2 z-20 hidden rounded-2xl border border-[#E8DCCF] bg-[#FFFBF7]/95 p-3 shadow-[0_10px_35px_rgba(80,50,25,0.10)] backdrop-blur-md sm:block"
      >
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#F5C99F]/50 text-[#94592E]">
            <Code2 size={18} />
          </div>

          <div>
            <p className="text-xs font-bold text-[#0A0A0D]">
              Clean Code
            </p>

            <p className="mt-0.5 text-[10px] text-[#6B5D52]">
              Built with purpose
            </p>
          </div>
        </div>
      </motion.div>

      {/* Floating responsive badge */}
      <motion.div
        animate={
          reduceMotion
            ? undefined
            : { y: [0, 8, 0] }
        }
        transition={{
          duration: 4.5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute right-0 top-14 z-20 hidden items-center gap-2 rounded-full border border-[#E8DCCF] bg-[#FFFBF7]/95 px-4 py-2.5 shadow-lg sm:flex"
      >
        <Smartphone
          size={15}
          className="text-[#B77842]"
        />

        <span className="text-[11px] font-semibold text-[#0A0A0D]">
          Mobile Ready
        </span>
      </motion.div>
    </div>
  );
}

// ==========================================
// MAIN HERO SECTION
// ==========================================

export default function Hero() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="home"
      className="relative isolate scroll-mt-24 overflow-hidden bg-[#FFFBF7] px-4 pb-10 pt-8 text-[#0A0A0D] sm:px-6 sm:pb-12 sm:pt-10 md:px-8 lg:pb-14 lg:pt-12"
    >
      <BackgroundWaves />

      <div className="relative mx-auto w-full max-w-7xl">
        {/* Top brand bar */}
        <motion.div
          initial={
            reduceMotion ? false : { opacity: 0 }
          }
          animate={{ opacity: 1 }}
          transition={{
            delay: reduceMotion ? 0 : 1.7,
            duration: 0.5,
          }}
          className="mb-7 flex items-center justify-between gap-4 border-b border-[#E8DCCF] pb-4 sm:mb-9 lg:mb-10"
        >
          <div className="flex min-w-0 items-center gap-2.5">
            <span className="relative flex h-2.5 w-2.5 shrink-0">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#B77842] opacity-40 motion-reduce:animate-none" />

              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#B77842]" />
            </span>

            <span className="text-[10px] font-bold uppercase tracking-[0.13em] text-[#6B5D52] sm:text-xs">
              Rachix Studio — Digital Experiences
            </span>
          </div>

          <span className="hidden text-[10px] font-semibold uppercase tracking-widest text-[#8C7C6D] md:block">
            Independent Creative Web Studio
          </span>
        </motion.div>

        {/* Main content grid */}
        <div className="grid grid-cols-1 items-center gap-8 md:gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-8 xl:gap-14">
          {/* LEFT CONTENT */}
          <motion.div
            initial={
              reduceMotion
                ? false
                : { opacity: 0, y: 22 }
            }
            animate={{ opacity: 1, y: 0 }}
            transition={{
              delay: reduceMotion ? 0 : 1.8,
              duration: reduceMotion ? 0 : 0.7,
              ease,
            }}
            className="relative z-10 min-w-0"
          >
            {/* Intro badge */}
            <div className="mb-5 inline-flex max-w-full items-center gap-2 rounded-full border border-[#E8DCCF] bg-[#F8F0E7] px-3.5 py-2 sm:mb-6 sm:px-4">
              <Sparkles
                size={14}
                className="shrink-0 text-[#B77842]"
              />

              <span className="text-[9px] font-bold uppercase tracking-[0.1em] text-[#94592E] sm:text-[11px]">
                Creative Web Design & Development
              </span>
            </div>

            {/* Main heading */}
            <h1 className="text-[clamp(2.5rem,8.5vw,4.8rem)] font-black leading-[1.06] tracking-[-0.055em] lg:text-[clamp(3rem,4.7vw,4.8rem)]">
              Your vision.
              <br />
              Our digital
              <br />

              <span className="relative inline-block">
                <span className="relative z-10 bg-gradient-to-r from-[#94592E] via-[#B77842] to-[#C88F60] bg-clip-text text-transparent">
                  craft.
                </span>

                <motion.svg
                  viewBox="0 0 260 20"
                  preserveAspectRatio="none"
                  className="absolute -bottom-1 left-0 h-3 w-full sm:h-4"
                  aria-hidden="true"
                >
                  <motion.path
                    d="M4 14 Q130 -4 256 10"
                    fill="none"
                    stroke="#F5C99F"
                    strokeWidth="8"
                    strokeLinecap="round"
                    initial={
                      reduceMotion
                        ? false
                        : { pathLength: 0 }
                    }
                    animate={{ pathLength: 1 }}
                    transition={{
                      delay: reduceMotion ? 0 : 2.4,
                      duration: reduceMotion ? 0 : 0.8,
                    }}
                  />
                </motion.svg>
              </span>
            </h1>

            {/* Description */}
            <p className="mt-6 max-w-[540px] text-sm leading-7 text-[#6B5D52] sm:text-base sm:leading-8">
              We design and develop modern, high-performance
              websites that turn your ideas into meaningful
              digital experiences. Built to elevate your brand,
              connect with customers and grow your business.
            </p>

            {/* Services */}
            <div className="mt-5 flex flex-wrap gap-2">
              {services.map((service) => (
                <span
                  key={service}
                  className="rounded-full border border-[#E8DCCF] bg-[#FFFBF7]/80 px-3 py-2 text-[10px] font-medium text-[#6B5D52] transition-colors hover:border-[#B77842]/40 hover:bg-[#F8F0E7] sm:text-xs"
                >
                  {service}
                </span>
              ))}
            </div>

            {/* CTA buttons */}
            <div className="mt-7 flex flex-col gap-3 min-[420px]:flex-row min-[420px]:flex-wrap">
              <Link
                href="/#contact"
                className="group inline-flex min-h-12 items-center justify-center gap-4 rounded-full bg-[#0A0A0D] px-6 py-3.5 text-sm font-bold text-white shadow-[0_8px_20px_rgba(10,10,13,0.12)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#94592E] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B77842] motion-reduce:transform-none"
              >
                Start Your Project

                <ArrowUpRight
                  size={18}
                  className="text-[#F5C99F] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </Link>

              <Link
                href="/#projects"
                className="group inline-flex min-h-12 items-center justify-center gap-3 rounded-full border border-[#E8DCCF] bg-[#FFFBF7]/70 px-6 py-3.5 text-sm font-bold text-[#0A0A0D] transition-all duration-300 hover:border-[#B77842] hover:bg-[#F8F0E7] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B77842]"
              >
                Explore Our Work

                <ArrowDownRight
                  size={17}
                  className="text-[#B77842] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                />
              </Link>
            </div>

            {/* Capabilities */}
            <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-[#E8DCCF] pt-5">
              {capabilities.map(({ icon: Icon, label }) => (
                <div
                  key={label}
                  className="flex items-center gap-2"
                >
                  <Icon
                    size={16}
                    className="shrink-0 text-[#B77842]"
                  />

                  <span className="text-[11px] font-semibold text-[#6B5D52]">
                    {label}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* RIGHT ANIMATED VISUAL */}
          <motion.div
            initial={
              reduceMotion
                ? false
                : { opacity: 0, scale: 0.96 }
            }
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              delay: reduceMotion ? 0 : 1.8,
              duration: reduceMotion ? 0 : 0.8,
              ease,
            }}
            className="relative mx-auto w-full min-w-0 max-w-[650px]"
          >
            <LaptopIllustration />

            {/* Device compatibility */}
            <div className="mx-auto mt-2 flex max-w-md flex-wrap items-center justify-center gap-x-5 gap-y-3 border-t border-[#E8DCCF] pt-4 sm:gap-x-8">
              {[
                { icon: Monitor, label: "Desktop" },
                { icon: Smartphone, label: "Mobile" },
                {
                  icon: CheckCircle2,
                  label: "Responsive",
                },
              ].map(({ icon: Icon, label }) => (
                <div
                  key={label}
                  className="flex items-center gap-2"
                >
                  <Icon
                    size={15}
                    className="text-[#B77842]"
                  />

                  <span className="text-[10px] font-semibold text-[#6B5D52] sm:text-xs">
                    {label}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* STATS SECTION */}
        <motion.div
          initial={
            reduceMotion
              ? false
              : { opacity: 0, y: 15 }
          }
          animate={{ opacity: 1, y: 0 }}
          transition={{
            delay: reduceMotion ? 0 : 2,
            duration: 0.6,
            ease,
          }}
          className="mt-8 grid grid-cols-3 rounded-2xl border border-[#E8DCCF] bg-[#FFFBF7]/85 py-5 shadow-[0_8px_30px_rgba(80,50,25,0.04)] backdrop-blur-sm sm:mt-10 sm:rounded-3xl sm:py-6 lg:mt-12"
        >
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className={`min-w-0 px-2 text-center sm:px-5 ${
                index === 1
                  ? "border-x border-[#E8DCCF]"
                  : ""
              }`}
            >
              <p className="text-[clamp(1.15rem,3.8vw,2.2rem)] font-black leading-tight tracking-tight text-[#0A0A0D]">
                {stat.value}
              </p>

              <div className="mx-auto my-2 h-0.5 w-6 rounded-full bg-[#B77842]/60" />

              <p className="text-[9px] font-semibold uppercase leading-relaxed tracking-wide text-[#6B5D52] sm:text-[11px]">
                {stat.label}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
