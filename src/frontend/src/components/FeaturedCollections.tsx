import EditableText from "@/components/editor/EditableText";
import { motion } from "motion/react";

const collections = [
  {
    id: "men",
    label: "Men",
    sub: "SHOP MEN",
    gradient:
      "linear-gradient(135deg, oklch(0.20 0.02 250) 0%, oklch(0.38 0.05 240) 100%)",
  },
  {
    id: "women",
    label: "Women",
    sub: "SHOP WOMEN",
    gradient:
      "linear-gradient(135deg, oklch(0.30 0.04 15) 0%, oklch(0.50 0.08 25) 100%)",
  },
  {
    id: "summer",
    label: "Summer Edit",
    sub: "SHOP SUMMER",
    gradient:
      "linear-gradient(135deg, oklch(0.40 0.06 75) 0%, oklch(0.60 0.09 85) 100%)",
  },
];

export default function FeaturedCollections() {
  return (
    <section id="collections" className="py-20 bg-background">
      <div className="max-w-[1160px] mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex items-center justify-between mb-10"
        >
          <h2 className="font-sans text-xs font-medium tracking-[0.2em] uppercase text-foreground">
            Featured Collections
          </h2>
          <a
            href="#arrivals"
            className="font-sans text-xs tracking-[0.12em] uppercase text-muted-foreground hover:text-foreground transition-colors"
          >
            View All
          </a>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {collections.map((col, i) => (
            <motion.div
              key={col.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group relative overflow-hidden cursor-pointer"
              style={{ aspectRatio: "3/4" }}
              data-ocid={`collections.item.${i + 1}`}
            >
              <div
                className="absolute inset-0 transition-transform duration-700 group-hover:scale-105"
                style={{ background: col.gradient }}
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors duration-300" />
              <div className="absolute inset-0 flex flex-col items-center justify-end pb-10 text-white text-center">
                <h3 className="font-serif text-3xl font-bold uppercase tracking-wide mb-3">
                  <EditableText
                    textKey={`collection.${col.id}.label`}
                    defaultValue={col.label}
                    className="font-serif text-3xl font-bold uppercase tracking-wide"
                  />
                </h3>
                <span className="font-sans text-xs tracking-[0.18em] uppercase opacity-80 group-hover:opacity-100 transition-opacity border-b border-white/50 pb-0.5">
                  {col.sub}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
