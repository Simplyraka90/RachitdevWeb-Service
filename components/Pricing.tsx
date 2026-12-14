
"use client";

import { useState } from "react";
import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "motion/react";

import {
  ArrowUpRight,
  ArrowRight,
  Check,
  Crown,
  HeartHandshake,
  MonitorSmartphone,
  Palette,
  Rocket,
  Sparkles,
  Zap,
  MessageCircle,
  PencilRuler,
  Code2,
  Plus,
  Minus,
  ShieldCheck,
  Globe2,
  Layers3,
  type LucideIcon,
} from "lucide-react";

// ==========================================
// CONFIGURATION
// ==========================================

const PHONE = "918576971890";

const ease = [0.22, 1, 0.36, 1] as const;

// ==========================================
// TYPES
// ==========================================

interface PricingPlan {
  name: string;
  price: string;
  tagline: string;
  description: string;
  features: string[];
  popular: boolean;
  button: string;
  icon: LucideIcon;
}

interface Benefit {
  icon: LucideIcon;
  title: string;
  description: string;
}

interface ProcessStep {
  number: string;
  icon: LucideIcon;
  title: string;
  description: string;
}

interface FAQItem {
  question: string;
  answer: string;
}

// ==========================================
// PRICING DATA
// ==========================================

const plans: PricingPlan[] = [
  {
    name: "Starter",
    price: "₹6,999",
    tagline: "Build your online presence",
    description:
      "Everything you need to establish a professional online presence for your small business.",
    features: [
      "1–3 essential website pages",
      "Clean and professional UI design",
      "Fully responsive website",
      "Contact form integration",
      "Direct WhatsApp integration",
      "Essential business information",
    ],
    popular: false,
    button: "Get Started",
    icon: Rocket,
  },
  {
    name: "Professional",
    price: "₹14,999",
    tagline: "Take your business further",
    description:
      "A premium digital experience for growing businesses looking to stand out and attract more customers.",
    features: [
      "Up to 8 website pages",
      "Premium custom UI/UX design",
      "Modern 3D effects & animations",
      "Custom logo design",
      "Fully responsive website",
      "Standard API integration",
      "Contact and inquiry forms",
    ],
    popular: true,
    button: "Choose Professional",
    icon: Sparkles,
  },
  {
    name: "Premium / Custom",
    price: "₹20,000+",
    tagline: "Built around your vision",
    description:
      "A completely tailored digital solution designed around your business goals and unique requirements.",
    features: [
      "Custom pages and layouts",
      "Advanced UI/UX & 3D effects",
      "Logo and brand identity",
      "Advanced API integrations",
      "E-commerce & booking systems",
      "Custom business functionality",
      "Fully responsive website",
      "Features as per requirements",
    ],
    popular: false,
    button: "Discuss Your Project",
    icon: Crown,
  },
];

// ==========================================
// BENEFITS DATA
// ==========================================

const benefits: Benefit[] = [
  {
    icon: Palette,
    title: "Design That Stands Out",
    description:
      "Thoughtfully crafted interfaces that reflect your brand identity and create a lasting impression.",
  },
  {
    icon: MonitorSmartphone,
    title: "Every Screen. Perfect Fit.",
    description:
      "Responsive layouts designed to deliver a consistent experience across mobile, tablet and desktop.",
  },
  {
    icon: Zap,
    title: "Performance Focused",
    description:
      "Lightweight components, smooth interactions and modern development practices.",
  },
  {
    icon: HeartHandshake,
    title: "Personal Communication",
    description:
      "Direct communication and collaborative feedback throughout your website development journey.",
  },
];

// ==========================================
// DEVELOPMENT PROCESS
// ==========================================

const steps: ProcessStep[] = [
  {
    number: "01",
    icon: MessageCircle,
    title: "Discover",
    description:
      "We understand your business, goals, audience and project requirements.",
  },
  {
    number: "02",
    icon: PencilRuler,
    title: "Design",
    description:
      "We create a thoughtful visual direction and plan your website experience.",
  },
  {
    number: "03",
    icon: Code2,
    title: "Develop",
    description:
      "We transform the approved design into a responsive, functional website.",
  },
  {
    number: "04",
    icon: Rocket,
    title: "Launch",
    description:
      "We review, test and prepare your website for its official launch.",
  },
];

// ==========================================
// FAQ DATA
// ==========================================

const faqs: FAQItem[] = [
  {
    question: "How much does a website cost?",
    answer:
      "Our website packages start at ₹6,999. The final price depends on the number of pages, design complexity, integrations and functionality required.",
  },
  {
    question: "Are domain and hosting included?",
    answer:
      "Domain registration, hosting and paid third-party services are quoted separately. We can help you select suitable options based on your requirements.",
  },
  {
    question: "How long will my website take to complete?",
    answer:
      "The timeline depends on the project scope, content availability and feedback process. We discuss the expected delivery timeline before starting development.",
  },
  {
    question: "Will my website work on mobile devices?",
    answer:
      "Yes. All our website packages include responsive layouts designed for mobile phones, tablets, laptops and desktop screens.",
  },
  {
    question: "Can I request custom features?",
    answer:
      "Absolutely. We can discuss custom features such as booking systems, e-commerce functionality, API integrations and other business-specific requirements.",
  },
  {
    question: "Do you provide support after launch?",
    answer:
      "Post-launch support and ongoing maintenance can be discussed according to your project requirements. The agreed scope and terms will be shared before development.",
  },
];

// ==========================================
// WHATSAPP UTILITIES
// ==========================================

function whatsappLink(
  plan?: string,
  price?: string
) {
  const message =
    plan && price
      ? `Hi Rachix Studio! I'm interested in the ${plan} website package (${price}). I'd like to discuss my business requirements. Please share more details.`
      : "Hi Rachix Studio! I'm interested in building a custom website for my business. I'd like to discuss my project requirements.";

  return `https://wa.me/${PHONE}?text=${encodeURIComponent(
    message
  )}`;
}

// ==========================================
// BACKGROUND WAVES
// ==========================================

function PricingBackground() {
  const reduce = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
    >
      {/* Ambient copper glow */}

      <div className="absolute -left-40 top-20 h-[420px] w-[420px] rounded-full bg-[#F5C99F]/25 blur-[120px]" />

      <div className="absolute -right-40 top-[35%] h-[450px] w-[450px] rounded-full bg-[#B77842]/10 blur-[130px]" />

      <div className="absolute -bottom-32 left-1/3 h-[400px] w-[400px] rounded-full bg-[#F5C99F]/20 blur-[120px]" />

      {/* Subtle background grid */}

      <div
        className="absolute inset-0 opacity-[0.045]"
        style={{
          backgroundImage:
            "linear-gradient(#B77842 1px, transparent 1px), linear-gradient(90deg, #B77842 1px, transparent 1px)",
          backgroundSize: "60px 60px",
          maskImage:
            "linear-gradient(to bottom, black, transparent 85%)",
        }}
      />

      {/* Animated line waves */}

      <motion.svg
        viewBox="0 0 1440 700"
        preserveAspectRatio="xMidYMid slice"
        className="absolute left-0 top-0 h-[750px] w-full"
        animate={
          reduce
            ? undefined
            : { y: [0, -15, 0] }
        }
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        {Array.from({ length: 16 }, (_, i) => (
          <path
            key={i}
            d={`
              M -100 ${220 + i * 17}
              C 250 ${20 + i * 15},
                450 ${560 + i * 8},
                800 ${300 + i * 12}
              S 1250 ${40 + i * 15},
                1540 ${280 + i * 10}
            `}
            fill="none"
            stroke="#B77842"
            strokeWidth="0.8"
            opacity={0.035 + i * 0.004}
          />
        ))}
      </motion.svg>

      {/* Bottom layered waves */}

      <svg
        viewBox="0 0 1440 180"
        preserveAspectRatio="none"
        className="absolute bottom-0 left-0 h-24 w-full sm:h-32 lg:h-40"
      >
        <motion.path
          fill="#F5C99F"
          opacity="0.15"
          d="M0 80 C280 160 440 10 720 70 S1160 150 1440 30 V180 H0Z"
          animate={
            reduce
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
            duration: 14,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        <path
          d="M0 130 C300 60 480 170 760 110 S1200 60 1440 120 V180 H0Z"
          fill="#E8DCCF"
          opacity=".4"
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
// REUSABLE ANIMATION HOOK
// ==========================================

function useReveal() {
  const reduce = useReducedMotion();

  return (delay = 0, y = 20) => ({
    initial: reduce
      ? (false as const)
      : { opacity: 0, y },

    whileInView: {
      opacity: 1,
      y: 0,
    },

    viewport: {
      once: true,
      amount: 0.1,
    },

    transition: {
      duration: reduce ? 0 : 0.65,
      delay: reduce ? 0 : delay,
      ease,
    },
  });
}

// ==========================================
// REUSABLE SECTION HEADER
// ==========================================

function SectionHeader({
  eyebrow,
  title,
  highlight,
  description,
}: {
  eyebrow: string;
  title: string;
  highlight: string;
  description: string;
}) {
  const reveal = useReveal();

  return (
    <div className="mx-auto mb-8 max-w-2xl text-center sm:mb-10 lg:mb-12">
      <motion.div {...reveal(0, 12)}>
        <span className="inline-flex max-w-full items-center gap-2 rounded-full border border-[#E8DCCF] bg-[#F8F0E7] px-4 py-2 text-[10px] font-bold uppercase tracking-[0.13em] text-[#94592E] sm:text-[11px]">
          <Sparkles
            size={14}
            className="shrink-0 text-[#B77842]"
          />

          {eyebrow}
        </span>
      </motion.div>

      <motion.h2
        {...reveal(0.08)}
        className="mt-4 text-[clamp(1.85rem,4.5vw,3.4rem)] font-black leading-[1.12] tracking-[-0.045em] text-[#0A0A0D]"
      >
        {title}{" "}

        <span className="bg-linear-to-r from-[#94592E] via-[#B77842] to-[#A66D3F] bg-clip-text text-transparent">
          {highlight}
        </span>
      </motion.h2>

      <motion.p
        {...reveal(0.15)}
        className="mx-auto mt-4 max-w-xl text-sm leading-7 text-[#71675F] sm:text-base sm:leading-8"
      >
        {description}
      </motion.p>
    </div>
  );
}

// ==========================================
// PRICING CARD
// ==========================================

function PricingCard({
  plan,
  index,
}: {
  plan: PricingPlan;
  index: number;
}) {
  const reveal = useReveal();
  const reduce = useReducedMotion();

  const Icon = plan.icon;
  const featured = plan.popular;

  return (
    <motion.article
      {...reveal(index * 0.09, 24)}
      whileHover={
        reduce
          ? undefined
          : {
              y: -5,
              transition: { duration: 0.25 },
            }
      }
      className={`
        group relative isolate flex h-full min-w-0
        flex-col overflow-hidden rounded-[26px]
        border p-5 transition-shadow duration-300
        sm:p-6 lg:p-7
        ${
          featured
            ? "border-[#34291F] bg-[#0A0A0D] text-white shadow-[0_20px_60px_rgba(55,35,20,0.17)]"
            : "border-[#E8DCCF] bg-[#FFFBF7] text-[#0A0A0D] shadow-[0_8px_35px_rgba(65,40,20,0.04)] hover:shadow-[0_15px_40px_rgba(65,40,20,0.09)]"
        }
      `}
    >
      {/* Featured card background */}

      {featured && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
        >
          <div className="absolute -right-24 -top-24 h-64 w-64 rounded-full bg-[#B77842]/25 blur-[75px]" />

          <div className="absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-[#F5C99F]/10 blur-[90px]" />

          <svg
            viewBox="0 0 400 250"
            className="absolute bottom-0 right-0 w-full opacity-30"
          >
            {Array.from({ length: 9 }, (_, i) => (
              <path
                key={i}
                d={`
                  M -20 ${80 + i * 15}
                  Q 100 ${-20 + i * 12},
                    220 ${110 + i * 8}
                  T 420 ${70 + i * 15}
                `}
                fill="none"
                stroke="#B77842"
                strokeWidth=".7"
              />
            ))}
          </svg>
        </div>
      )}

      {/* Card top row */}

      <div className="flex min-h-12 items-center justify-between gap-3">
        <div
          className={`
            flex h-12 w-12 shrink-0 items-center
            justify-center rounded-2xl border
            ${
              featured
                ? "border-[#F5C99F]/15 bg-[#F5C99F]/10 text-[#F5C99F]"
                : "border-[#E8DCCF] bg-[#F8F0E7] text-[#B77842]"
            }
          `}
        >
          <Icon size={23} strokeWidth={1.8} />
        </div>

        {featured ? (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F5C99F] px-3 py-1.5 text-[9px] font-extrabold uppercase tracking-wider text-[#0A0A0D] sm:text-[10px]">
            <Sparkles size={11} />
            Most Popular
          </span>
        ) : (
          <span className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#94592E]">
            Plan 0{index + 1}
          </span>
        )}
      </div>

      {/* Plan heading */}

      <div className="mt-5">
        <h3
          className={`text-xl font-extrabold tracking-tight ${
            featured
              ? "text-white"
              : "text-[#0A0A0D]"
          }`}
        >
          {plan.name}
        </h3>

        <p
          className={`mt-1.5 text-xs font-medium ${
            featured
              ? "text-[#F5C99F]"
              : "text-[#94592E]"
          }`}
        >
          {plan.tagline}
        </p>
      </div>

      {/* Price */}

      <div className="mt-6">
        <p
          className={`text-[clamp(2.2rem,4vw,3.1rem)] font-black leading-none tracking-[-0.06em] ${
            featured
              ? "text-[#F5C99F]"
              : "text-[#0A0A0D]"
          }`}
        >
          {plan.price}
        </p>

        <p
          className={`mt-2 text-xs font-medium ${
            featured
              ? "text-neutral-400"
              : "text-[#71675F]"
          }`}
        >
          Starting project price
        </p>
      </div>

      {/* Description */}

      <p
        className={`mt-4 text-sm leading-7 lg:min-h-[84px] ${
          featured
            ? "text-neutral-300"
            : "text-[#71675F]"
        }`}
      >
        {plan.description}
      </p>

      {/* Divider */}

      <div
        className={`my-5 h-px w-full ${
          featured
            ? "bg-white/10"
            : "bg-[#E8DCCF]"
        }`}
      />

      {/* Features */}

      <div className="flex-1">
        <p
          className={`mb-4 text-[11px] font-bold uppercase tracking-[0.12em] ${
            featured
              ? "text-[#F5C99F]"
              : "text-[#94592E]"
          }`}
        >
          What&apos;s included
        </p>

        <ul className="space-y-3.5">
          {plan.features.map((feature) => (
            <li
              key={feature}
              className="flex min-w-0 items-start gap-3"
            >
              <span
                className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                  featured
                    ? "bg-[#F5C99F]/10 text-[#F5C99F]"
                    : "bg-[#F8F0E7] text-[#94592E]"
                }`}
              >
                <Check
                  size={12}
                  strokeWidth={2.7}
                  aria-hidden="true"
                />
              </span>

              <span
                className={`min-w-0 text-[13px] leading-6 ${
                  featured
                    ? "text-neutral-200"
                    : "text-[#514941]"
                }`}
              >
                {feature}
              </span>
            </li>
          ))}
        </ul>
      </div>

      {/* CTA */}

      <div className="mt-7">
        <motion.a
          href={whatsappLink(
            plan.name,
            plan.price
          )}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Discuss the ${plan.name} plan on WhatsApp (opens in a new tab)`}
          whileTap={
            reduce ? undefined : { scale: 0.98 }
          }
          className={`
            group/button flex min-h-12 w-full
            items-center justify-center gap-3
            rounded-xl px-4 py-3 text-center
            text-sm font-bold transition-colors
            duration-300 focus-visible:outline-2
            focus-visible:outline-offset-4
            focus-visible:outline-[#B77842]
            ${
              featured
                ? "bg-[#F5C99F] text-[#0A0A0D] hover:bg-[#F8D8B8]"
                : "bg-[#0A0A0D] text-white hover:bg-[#94592E]"
            }
          `}
        >
          {plan.button}

          <ArrowUpRight
            size={17}
            className={`shrink-0 transition-transform duration-300 group-hover/button:-translate-y-0.5 group-hover/button:translate-x-0.5 motion-reduce:transform-none ${
              featured
                ? "text-[#0A0A0D]"
                : "text-[#F5C99F]"
            }`}
          />
        </motion.a>

        <p
          className={`mt-3 flex items-center justify-center gap-1.5 text-center text-[10px] ${
            featured
              ? "text-neutral-400"
              : "text-[#71675F]"
          }`}
        >
          <MessageCircle size={12} />
          Discuss directly on WhatsApp
        </p>
      </div>
    </motion.article>
  );
}

// ==========================================
// TRUST STRIP
// ==========================================

function TrustStrip() {
  const reveal = useReveal();

  const items = [
    {
      icon: ShieldCheck,
      label: "Transparent Pricing",
    },
    {
      icon: MonitorSmartphone,
      label: "Responsive Design",
    },
    {
      icon: Globe2,
      label: "Modern Web Solutions",
    },
    {
      icon: HeartHandshake,
      label: "Direct Communication",
    },
  ];

  return (
    <motion.div
      {...reveal(0.1)}
      className="mt-7 grid grid-cols-2 gap-x-3 gap-y-5 rounded-2xl border border-[#E8DCCF] bg-[#FFFBF7]/80 px-3 py-5 backdrop-blur-sm sm:px-5 lg:grid-cols-4"
    >
      {items.map(({ icon: Icon, label }) => (
        <div
          key={label}
          className="flex min-w-0 items-center justify-center gap-2"
        >
          <Icon
            size={17}
            className="shrink-0 text-[#B77842]"
          />

          <span className="text-[10px] font-semibold leading-5 text-[#514941] sm:text-xs">
            {label}
          </span>
        </div>
      ))}
    </motion.div>
  );
}

// ==========================================
// BENEFITS SECTION
// ==========================================

function BenefitsSection() {
  const reveal = useReveal();
  const reduce = useReducedMotion();

  return (
    <div className="mt-16 sm:mt-20 lg:mt-24">
      <SectionHeader
        eyebrow="The Rachix Difference"
        title="More than just"
        highlight="a website."
        description="We combine thoughtful design and modern technology to create digital experiences that represent your business."
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
        {benefits.map((benefit, index) => {
          const Icon = benefit.icon;

          return (
            <motion.article
              key={benefit.title}
              {...reveal(index * 0.07)}
              whileHover={
                reduce
                  ? undefined
                  : {
                      y: -4,
                      transition: {
                        duration: 0.25,
                      },
                    }
              }
              className="group relative flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border border-[#E8DCCF] bg-[#FFFBF7] p-5 transition-colors duration-300 hover:border-[#B77842]/50 sm:p-6"
            >
              {/* Decorative number */}

              <span
                aria-hidden="true"
                className="absolute right-4 top-3 text-4xl font-black tracking-tighter text-[#E8DCCF]/55"
              >
                0{index + 1}
              </span>

              <div className="relative flex h-12 w-12 items-center justify-center rounded-2xl border border-[#E8DCCF] bg-[#F8F0E7] text-[#B77842] transition-colors duration-300 group-hover:bg-[#0A0A0D] group-hover:text-[#F5C99F]">
                <Icon
                  size={22}
                  strokeWidth={1.8}
                />
              </div>

              <h3 className="relative mt-5 text-base font-extrabold leading-snug tracking-tight text-[#0A0A0D]">
                {benefit.title}
              </h3>

              <p className="relative mt-3 flex-1 text-[13px] leading-7 text-[#71675F]">
                {benefit.description}
              </p>

              <div className="mt-5 h-0.5 w-8 rounded-full bg-[#B77842]/60 transition-all duration-300 group-hover:w-14" />
            </motion.article>
          );
        })}
      </div>
    </div>
  );
}

// ==========================================
// DEVELOPMENT PROCESS SECTION
// ==========================================

function ProcessSection() {
  const reveal = useReveal();

  return (
    <div className="mt-16 sm:mt-20 lg:mt-24">
      <SectionHeader
        eyebrow="Our Development Process"
        title="From your idea"
        highlight="to reality."
        description="A clear, collaborative process that keeps your project moving from the first conversation to the final launch."
      />

      <div className="relative rounded-[28px] border border-[#E8DCCF] bg-[#FFFBF7]/90 p-5 sm:p-7 lg:p-9">
        {/* Desktop connecting line */}

        <div
          aria-hidden="true"
          className="absolute left-[13%] right-[13%] top-[65px] hidden border-t border-dashed border-[#B77842]/40 lg:block"
        />

        <div className="relative grid grid-cols-1 gap-7 sm:grid-cols-2 sm:gap-8 lg:grid-cols-4 lg:gap-5">
          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <motion.div
                key={step.number}
                {...reveal(index * 0.1)}
                className="relative flex min-w-0 items-start gap-4 sm:flex-col sm:items-center sm:text-center"
              >
                {/* Step icon */}

                <div className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-[#E8DCCF] bg-[#F8F0E7] text-[#B77842] shadow-[0_4px_15px_rgba(80,50,25,0.05)]">
                  <Icon
                    size={24}
                    strokeWidth={1.8}
                  />

                  <span className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full border-2 border-[#FFFBF7] bg-[#0A0A0D] text-[9px] font-bold text-[#F5C99F]">
                    {step.number}
                  </span>
                </div>

                {/* Mobile connecting line */}

                {index !== steps.length - 1 && (
                  <div
                    aria-hidden="true"
                    className="absolute bottom-[-22px] left-7 top-[62px] border-l border-dashed border-[#B77842]/30 sm:hidden"
                  />
                )}

                <div className="min-w-0">
                  <h3 className="text-lg font-extrabold tracking-tight text-[#0A0A0D]">
                    {step.title}
                  </h3>

                  <p className="mt-2 text-[13px] leading-7 text-[#71675F]">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// ==========================================
// FAQ ACCORDION
// ==========================================

function FAQSection() {
  const [active, setActive] = useState<
    number | null
  >(null);

  const reveal = useReveal();
  const reduce = useReducedMotion();

  return (
    <div className="mt-16 sm:mt-20 lg:mt-24">
      <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-14">
        {/* Left content */}

        <motion.div {...reveal()}>
          <span className="inline-flex items-center gap-2 rounded-full border border-[#E8DCCF] bg-[#F8F0E7] px-4 py-2 text-[10px] font-bold uppercase tracking-wider text-[#94592E]">
            <MessageCircle size={14} />
            Frequently Asked Questions
          </span>

          <h2 className="mt-5 text-[clamp(2rem,4vw,3rem)] font-black leading-[1.12] tracking-[-0.045em] text-[#0A0A0D]">
            Have questions?

            <span className="mt-1 block text-[#A66D3F]">
              We have answers.
            </span>
          </h2>

          <p className="mt-4 max-w-md text-sm leading-7 text-[#71675F] sm:text-base">
            Everything you need to know before
            starting your website development
            journey with Rachix Studio.
          </p>

          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-6 inline-flex items-center gap-2 rounded-lg py-2 text-sm font-bold text-[#94592E] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B77842]"
          >
            Ask us a question

            <ArrowRight
              size={17}
              className="transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transform-none"
            />
          </a>
        </motion.div>

        {/* Accordion */}

        <div className="space-y-3">
          {faqs.map((faq, index) => {
            const isOpen = active === index;

            const buttonId = `rachix-faq-button-${index}`;
            const panelId = `rachix-faq-panel-${index}`;

            return (
              <motion.div
                key={faq.question}
                {...reveal(index * 0.05, 12)}
                className={`overflow-hidden rounded-2xl border transition-colors duration-300 ${
                  isOpen
                    ? "border-[#B77842]/40 bg-[#FFFBF7]"
                    : "border-[#E8DCCF] bg-[#FFFBF7]/75"
                }`}
              >
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() =>
                      setActive(
                        isOpen ? null : index
                      )
                    }
                    className="flex min-h-16 w-full items-center justify-between gap-4 rounded-2xl px-4 py-4 text-left focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#B77842] sm:px-5"
                  >
                    <span className="min-w-0 text-sm font-bold leading-6 text-[#0A0A0D]">
                      {faq.question}
                    </span>

                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors duration-300 ${
                        isOpen
                          ? "bg-[#0A0A0D] text-[#F5C99F]"
                          : "bg-[#F8F0E7] text-[#B77842]"
                      }`}
                    >
                      {isOpen ? (
                        <Minus size={16} />
                      ) : (
                        <Plus size={16} />
                      )}
                    </span>
                  </button>
                </h3>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                >
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{
                          height: 0,
                          opacity: 0,
                        }}
                        animate={{
                          height: "auto",
                          opacity: 1,
                        }}
                        exit={{
                          height: 0,
                          opacity: 0,
                        }}
                        transition={{
                          duration: reduce ? 0 : 0.3,
                          ease,
                        }}
                        className="overflow-hidden"
                      >
                        <p className="px-4 pb-5 pr-8 text-[13px] leading-7 text-[#71675F] sm:px-5">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// ==========================================
// CUSTOM PROJECT CTA
// ==========================================

function CustomProjectCTA() {
  const reveal = useReveal();
  const reduce = useReducedMotion();

  return (
    <motion.div
      {...reveal(0.05, 24)}
      className="relative isolate mt-14 overflow-hidden rounded-[28px] border border-[#30251C] bg-[#0A0A0D] px-5 py-9 text-white sm:mt-20 sm:px-9 sm:py-11 lg:rounded-[32px] lg:px-12 lg:py-14"
    >
      {/* Background glow */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 -top-32 -z-10 h-96 w-96 rounded-full bg-[#B77842]/30 blur-[110px]"
      />

      {/* Animated waves */}

      <motion.svg
        aria-hidden="true"
        viewBox="0 0 800 400"
        className="pointer-events-none absolute right-0 top-0 -z-10 h-full w-full opacity-30 lg:w-[60%]"
        preserveAspectRatio="xMidYMid slice"
        animate={
          reduce
            ? undefined
            : { y: [0, -10, 0] }
        }
        transition={{
          duration: 9,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        {Array.from({ length: 15 }, (_, i) => (
          <path
            key={i}
            d={`
              M -50 ${100 + i * 15}
              C 180 ${-50 + i * 12},
                300 ${350 + i * 10},
                500 ${160 + i * 12}
              S 720 ${20 + i * 15},
                850 ${150 + i * 12}
            `}
            fill="none"
            stroke="#B77842"
            strokeWidth="0.9"
          />
        ))}
      </motion.svg>

      <div className="grid grid-cols-1 items-center gap-7 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-12">
        {/* CTA content */}

        <div className="min-w-0">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#F5C99F]/20 bg-[#F5C99F]/10 px-3.5 py-2 text-[10px] font-bold uppercase tracking-wider text-[#F5C99F]">
            <Layers3 size={14} />
            Custom Digital Solutions
          </div>

          <h2 className="mt-5 max-w-2xl text-[clamp(1.9rem,4vw,3.2rem)] font-black leading-[1.12] tracking-[-0.045em]">
            Have something unique
            <span className="block text-[#F5C99F]">
              in mind?
            </span>
          </h2>

          <p className="mt-4 max-w-xl text-sm leading-7 text-neutral-300 sm:text-base">
            Not every business fits into a
            predefined package. Let&apos;s discuss
            your vision and build a digital
            solution tailored to your goals.
          </p>
        </div>

        {/* CTA buttons */}

        <div className="flex w-full flex-col gap-3 sm:flex-row lg:w-auto lg:flex-col">
          <motion.a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            whileTap={
              reduce
                ? undefined
                : { scale: 0.98 }
            }
            className="group inline-flex min-h-13 items-center justify-center gap-3 rounded-full bg-[#F5C99F] px-6 py-4 text-sm font-extrabold text-[#0A0A0D] transition-colors hover:bg-[#F8D8B8] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F5C99F]"
          >
            <MessageCircle size={18} />

            Discuss Your Project

            <ArrowUpRight
              size={17}
              className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transform-none"
            />
          </motion.a>

          <a
            href="/#contact"
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:border-[#F5C99F]/50 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F5C99F]"
          >
            Send an Inquiry
            <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </motion.div>
  );
}

// ==========================================
// MAIN PRICING COMPONENT
// ==========================================

export default function Pricing() {
  const reveal = useReveal();

  return (
    <section
      id="pricing"
      className="relative isolate w-full min-w-0 scroll-mt-28 overflow-hidden bg-[#FFFBF7] px-4 py-14 text-[#0A0A0D] sm:px-6 sm:py-16 md:px-8 lg:py-20"
    >
      <PricingBackground />

      <div className="relative mx-auto w-full max-w-7xl">
        {/* Section identifier */}

        <motion.div
          {...reveal(0, 10)}
          className="mb-8 flex items-center justify-between gap-4 border-b border-[#E8DCCF] pb-4 sm:mb-10"
        >
          <div className="flex min-w-0 items-center gap-2.5">
            <span className="h-2 w-2 shrink-0 rounded-full bg-[#B77842]" />

            <span className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#71675F] sm:text-xs">
              Rachix Studio / Pricing
            </span>
          </div>

          <span className="hidden text-[10px] font-semibold uppercase tracking-widest text-[#71675F] sm:block">
            Designed Around Your Business
          </span>
        </motion.div>

        {/* Pricing heading */}

        <SectionHeader
          eyebrow="Simple & Transparent Pricing"
          title="Premium websites."
          highlight="Practical pricing."
          description="Professional website development starting at ₹6,999. Choose a package that fits your business today and supports your vision for tomorrow."
        />

        {/* Pricing cards */}

        <div className="grid grid-cols-1 items-stretch gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-5 xl:gap-6">
          {plans.map((plan, index) => (
            <div
              key={plan.name}
              className={`h-full min-w-0 ${
                index === 2
                  ? "md:col-span-2 md:mx-auto md:w-full md:max-w-[560px] lg:col-span-1 lg:max-w-none"
                  : ""
              }`}
            >
              <PricingCard
                plan={plan}
                index={index}
              />
            </div>
          ))}
        </div>

        {/* Pricing disclaimer */}

        <motion.div
          {...reveal(0.08, 12)}
          className="mx-auto mt-6 flex max-w-3xl items-start justify-center gap-2.5 px-2"
        >
          <ShieldCheck
            size={16}
            className="mt-0.5 shrink-0 text-[#B77842]"
          />

          <p className="text-center text-[11px] leading-6 text-[#71675F] sm:text-xs">
            All prices are starting rates. Final
            quotations depend on project scope
            and requirements. Domain, hosting
            and paid third-party services are
            quoted separately.
          </p>
        </motion.div>

        {/* Trust strip */}

        <TrustStrip />

        {/* Why choose Rachix Studio */}

        <BenefitsSection />

        {/* Project workflow */}

        <ProcessSection />

        {/* Frequently asked questions */}

        <FAQSection />

        {/* Final conversion CTA */}

        <CustomProjectCTA />
      </div>
    </section>
  );
}
