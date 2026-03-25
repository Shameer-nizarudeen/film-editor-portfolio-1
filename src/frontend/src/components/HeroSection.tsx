import { motion } from "motion/react";
import { useRef } from "react";

const particles = Array.from({ length: 20 }, (_, i) => ({
  id: `particle-${i}`,
  left: `${(i * 5.3) % 100}%`,
  top: `${(i * 7.1) % 100}%`,
  size: (i % 3) + 1,
  duration: (i % 8) + 6,
  delay: i % 4,
}));

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);

  const stagger = (i: number) => ({
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0 },
    transition: {
      duration: 0.7,
      delay: 0.3 + i * 0.15,
      ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
    },
  });

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden film-grain"
      style={{
        background:
          "radial-gradient(ellipse 80% 70% at 50% 50%, oklch(0.13 0.008 240) 0%, oklch(0.085 0.006 240) 60%, oklch(0.05 0.003 240) 100%)",
      }}
    >
      <div
        className="absolute pointer-events-none"
        style={{
          right: "-10%",
          top: "20%",
          width: "500px",
          height: "500px",
          borderRadius: "50%",
          background:
            "radial-gradient(circle, oklch(0.78 0.14 75 / 0.08) 0%, transparent 70%)",
        }}
      />

      {particles.map((p) => (
        <div
          key={p.id}
          className="absolute rounded-full pointer-events-none animate-float"
          style={{
            left: p.left,
            top: p.top,
            width: `${p.size}px`,
            height: `${p.size}px`,
            background: "oklch(0.82 0.15 75)",
            opacity: 0.3,
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
          }}
        />
      ))}

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16 w-full text-center">
        <div className="flex flex-col items-center gap-5">
          <motion.span
            {...stagger(0)}
            className="nav-link text-xs tracking-[0.3em]"
            style={{ color: "oklch(0.82 0.15 75)" }}
          >
            MULTIMEDIA EDITOR & VISUAL STORYTELLER
          </motion.span>

          <motion.h1
            {...stagger(1)}
            className="font-serif font-bold leading-[1.08] tracking-tight"
            style={{
              fontSize: "clamp(2.4rem, 6vw, 4.5rem)",
              color: "oklch(0.95 0.005 80)",
            }}
          >
            Shameer
            <br />
            <span style={{ color: "oklch(0.82 0.15 75)" }}>Nizar</span>
          </motion.h1>

          <motion.p
            {...stagger(2)}
            className="text-body text-base md:text-lg max-w-md"
          >
            Crafting cinematic visuals, engaging edits, and powerful stories
            through the lens of creativity and modern digital trends.
          </motion.p>

          <motion.div
            {...stagger(3)}
            className="flex flex-wrap justify-center gap-3 pt-2"
          >
            <button
              type="button"
              onClick={() =>
                document
                  .querySelector("#experience")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              className="inline-flex items-center gap-2 px-7 py-3 rounded-full font-semibold text-sm transition-all duration-200 hover:shadow-gold hover:-translate-y-0.5"
              style={{
                background: "oklch(0.78 0.14 75)",
                color: "oklch(0.085 0.006 240)",
                border: "none",
                cursor: "pointer",
              }}
              data-ocid="hero.primary_button"
            >
              VIEW MY WORK
            </button>
            <a
              href="/assets/uploads/shameer_ns_resume-019d2666-f62e-71e0-b857-63c56ec3089e-1.pdf"
              target="_blank"
              rel="noopener noreferrer"
              download="Shameer_Nizar_CV.pdf"
              className="inline-flex items-center gap-2 px-7 py-3 rounded-full font-semibold text-sm transition-all duration-200 hover:-translate-y-0.5 no-underline"
              style={{
                border: "1.5px solid oklch(0.78 0.14 75 / 0.5)",
                color: "oklch(0.82 0.15 75)",
                background: "transparent",
                cursor: "pointer",
                textDecoration: "none",
              }}
              data-ocid="hero.secondary_button"
            >
              DOWNLOAD CV
            </a>
          </motion.div>
        </div>
      </div>

      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        animate={{ y: [0, 6, 0] }}
        transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
      >
        <span
          className="text-xs nav-link tracking-widest"
          style={{ color: "oklch(0.60 0.007 240)" }}
        >
          SCROLL
        </span>
        <div
          className="w-[1px] h-8"
          style={{
            background:
              "linear-gradient(to bottom, oklch(0.78 0.14 75), transparent)",
          }}
        />
      </motion.div>
    </section>
  );
}
