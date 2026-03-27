import EditableText from "@/components/editor/EditableText";
import { motion } from "motion/react";

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="pt-16 min-h-screen flex items-stretch bg-secondary"
    >
      <div className="max-w-[1160px] mx-auto px-6 w-full flex flex-col md:flex-row items-stretch">
        {/* Left column */}
        <div className="flex-1 flex flex-col justify-center py-20 pr-0 md:pr-16">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="font-sans text-xs tracking-[0.2em] uppercase text-muted-foreground mb-6"
          >
            <EditableText
              textKey="hero.season"
              defaultValue="Spring / Summer 2026"
            />
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-serif text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.05] tracking-tight text-foreground uppercase mb-8"
          >
            <EditableText
              textKey="hero.headline"
              defaultValue="The New Collection"
              tag="span"
            />
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="font-sans text-base text-muted-foreground mb-10 max-w-sm leading-relaxed"
          >
            <EditableText
              textKey="hero.subtext"
              defaultValue="Effortless style for every season. Curated pieces that blend timeless elegance with contemporary flair."
            />
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex gap-4"
          >
            <a
              href="#arrivals"
              className="inline-block bg-foreground text-primary-foreground font-sans text-xs font-medium tracking-[0.15em] uppercase px-8 py-4 hover:opacity-80 transition-opacity"
              data-ocid="hero.primary_button"
            >
              <EditableText
                textKey="hero.cta_primary"
                defaultValue="Shop New Arrivals"
              />
            </a>
            <a
              href="#collections"
              className="inline-block border border-border text-foreground font-sans text-xs font-medium tracking-[0.15em] uppercase px-8 py-4 hover:bg-foreground hover:text-primary-foreground transition-colors"
              data-ocid="hero.secondary_button"
            >
              <EditableText
                textKey="hero.cta_secondary"
                defaultValue="View Collections"
              />
            </a>
          </motion.div>
        </div>

        {/* Right column — editorial fashion image */}
        <motion.div
          initial={{ opacity: 0, scale: 1.03 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="hidden md:block w-[420px] lg:w-[480px] flex-shrink-0 relative overflow-hidden"
          style={{ minHeight: "calc(100vh - 64px)" }}
        >
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(160deg, oklch(0.22 0.01 50) 0%, oklch(0.35 0.02 60) 30%, oklch(0.50 0.04 70) 60%, oklch(0.65 0.06 80) 100%)",
            }}
          />
          <div
            className="absolute inset-0 opacity-20"
            style={{
              background:
                "radial-gradient(ellipse at 30% 20%, oklch(0.95 0.01 80 / 0.4) 0%, transparent 60%), radial-gradient(ellipse at 70% 80%, oklch(0.80 0.05 60 / 0.3) 0%, transparent 50%)",
            }}
          />
          <div className="absolute inset-0 flex items-end justify-center">
            <div
              className="w-40 h-96 rounded-full opacity-10"
              style={{
                background:
                  "linear-gradient(to top, oklch(0.95 0.01 80), transparent)",
              }}
            />
          </div>
          <div className="absolute bottom-12 left-8 right-8">
            <p className="font-serif text-3xl text-white/70 leading-tight">
              <EditableText
                textKey="hero.quote"
                defaultValue="Wear your story"
                className="font-serif text-3xl text-white/70 leading-tight"
              />
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
