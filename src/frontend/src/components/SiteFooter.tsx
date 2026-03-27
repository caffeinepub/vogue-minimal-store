import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Facebook, Instagram } from "lucide-react";
import { SiX } from "react-icons/si";

const footerLinks = {
  "Customer Service": [
    "Shipping & Returns",
    "Size Guide",
    "Store Locator",
    "Order Tracking",
  ],
  Company: ["About AURA", "Sustainability", "Press", "Careers"],
  Legal: ["Privacy Policy", "Terms of Service", "Cookie Settings"],
};

export default function SiteFooter() {
  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined"
      ? encodeURIComponent(window.location.hostname)
      : "";

  return (
    <footer
      style={{ backgroundColor: "oklch(0.10 0 0)" }}
      className="text-white"
    >
      <div className="max-w-[1160px] mx-auto px-6 py-16">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-16">
          <div className="col-span-2 md:col-span-1">
            <p className="font-serif text-2xl font-bold tracking-[0.15em] uppercase mb-4">
              AURA
            </p>
            <p className="font-sans text-xs text-white/50 leading-relaxed mb-6">
              Modern luxury for every wardrobe. Curated with care, delivered
              with love.
            </p>
            <div className="flex items-center gap-4">
              <button
                type="button"
                aria-label="Instagram"
                className="text-white/50 hover:text-white transition-colors"
              >
                <Instagram size={16} />
              </button>
              <button
                type="button"
                aria-label="X"
                className="text-white/50 hover:text-white transition-colors"
              >
                <SiX size={14} />
              </button>
              <button
                type="button"
                aria-label="Facebook"
                className="text-white/50 hover:text-white transition-colors"
              >
                <Facebook size={16} />
              </button>
            </div>
          </div>

          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <p className="font-sans text-[10px] font-medium tracking-[0.18em] uppercase text-white mb-4">
                {title}
              </p>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link}>
                    <span className="font-sans text-xs text-white/50 hover:text-white transition-colors cursor-pointer">
                      {link}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="col-span-2 md:col-span-1">
            <p className="font-sans text-[10px] font-medium tracking-[0.18em] uppercase text-white mb-4">
              Newsletter
            </p>
            <p className="font-sans text-xs text-white/50 mb-4 leading-relaxed">
              Subscribe for exclusive access to new arrivals and offers.
            </p>
            <div className="flex gap-2">
              <Input
                type="email"
                placeholder="Email address"
                className="bg-white/10 border-white/20 text-white placeholder:text-white/30 font-sans text-xs rounded-none focus:border-white"
                data-ocid="footer.input"
              />
              <Button
                type="button"
                variant="outline"
                className="border-white/30 text-white hover:bg-white hover:text-black font-sans text-[10px] tracking-[0.1em] uppercase rounded-none flex-shrink-0 bg-transparent"
                data-ocid="footer.submit_button"
              >
                Sign Up
              </Button>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-sans text-[11px] text-white/30">
            &copy; {year} AURA. All rights reserved.
          </p>
          <p className="font-sans text-[11px] text-white/30">
            Built with love using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${hostname}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white/60 transition-colors underline underline-offset-2"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
