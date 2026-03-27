import EditableText from "@/components/editor/EditableText";
import { motion } from "motion/react";

const offers = [
  {
    id: "seasonal",
    headline: "UP TO 40% OFF",
    sub: "Selected styles from last season",
    cta: "SHOP SALE",
    href: "#arrivals",
    gradient:
      "linear-gradient(135deg, oklch(0.18 0.02 260) 0%, oklch(0.28 0.04 250) 100%)",
  },
  {
    id: "new-season",
    headline: "NEW SEASON EDIT",
    sub: "Exclusive styles, first to you",
    cta: "EXPLORE NOW",
    href: "#collections",
    gradient:
      "linear-gradient(135deg, oklch(0.28 0.04 30) 0%, oklch(0.42 0.07 20) 100%)",
  },
];

export default function SpecialOffers() {
  return (
    <section id="offers" className="py-20 bg-background">
      <div className="max-w-[1160px] mx-auto px-6">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="font-sans text-xs font-medium tracking-[0.2em] uppercase text-foreground mb-10"
        >
          Special Offers
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {offers.map((offer, i) => (
            <motion.div
              key={offer.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.12 }}
              className="relative overflow-hidden group"
              style={{ minHeight: "380px" }}
              data-ocid={`offers.item.${i + 1}`}
            >
              <div
                className="absolute inset-0 transition-transform duration-700 group-hover:scale-105"
                style={{ background: offer.gradient }}
              />
              <div className="absolute inset-0 bg-black/30" />
              <div className="relative z-10 h-full flex flex-col items-center justify-center text-center p-10">
                <h3 className="font-serif text-4xl md:text-5xl font-bold text-white uppercase mb-4 leading-tight">
                  <EditableText
                    textKey={`offer.${offer.id}.headline`}
                    defaultValue={offer.headline}
                    className="font-serif text-4xl md:text-5xl font-bold text-white uppercase leading-tight"
                  />
                </h3>
                <p className="font-sans text-sm text-white/70 mb-8 tracking-wide">
                  <EditableText
                    textKey={`offer.${offer.id}.sub`}
                    defaultValue={offer.sub}
                    className="font-sans text-sm text-white/70 tracking-wide"
                  />
                </p>
                <a
                  href={offer.href}
                  className="inline-block bg-foreground text-primary-foreground font-sans text-xs font-medium tracking-[0.15em] uppercase px-8 py-3.5 hover:opacity-80 transition-opacity"
                  data-ocid={`offers.primary_button.${i + 1}`}
                >
                  <EditableText
                    textKey={`offer.${offer.id}.cta`}
                    defaultValue={offer.cta}
                    className="font-sans text-xs font-medium tracking-[0.15em] uppercase"
                  />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
