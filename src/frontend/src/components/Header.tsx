import { useEditMode } from "@/context/EditModeContext";
import { Menu, Pencil, Search, ShoppingBag, User, X } from "lucide-react";
import { useEffect, useState } from "react";

const navLinks = [
  { label: "New In", href: "#hero" },
  { label: "Men", href: "#collections" },
  { label: "Women", href: "#collections" },
  { label: "Accessories", href: "#arrivals" },
  { label: "Sale", href: "#offers" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { isEditing, toggleEditing } = useEditMode();

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 bg-background transition-shadow duration-300 ${
        scrolled ? "shadow-xs border-b border-border" : "border-b border-border"
      }`}
    >
      <div className="max-w-[1160px] mx-auto px-6 h-16 flex items-center justify-between">
        <a
          href="#hero"
          className="font-serif text-2xl font-bold tracking-[0.15em] uppercase text-foreground"
          data-ocid="nav.link"
        >
          AURA
        </a>

        <nav
          className="hidden md:flex items-center gap-8"
          aria-label="Main navigation"
        >
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="font-sans text-xs font-medium tracking-[0.12em] uppercase text-muted-foreground hover:text-foreground transition-colors duration-200"
              data-ocid="nav.link"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-5">
          <button
            type="button"
            aria-label="Search"
            className="text-muted-foreground hover:text-foreground transition-colors"
            data-ocid="nav.button"
          >
            <Search size={18} />
          </button>
          <button
            type="button"
            aria-label="Account"
            className="text-muted-foreground hover:text-foreground transition-colors"
            data-ocid="nav.button"
          >
            <User size={18} />
          </button>
          <button
            type="button"
            aria-label="Shopping bag"
            className="flex items-center gap-1.5 font-sans text-xs font-medium tracking-[0.1em] uppercase text-foreground hover:text-muted-foreground transition-colors"
            data-ocid="nav.button"
          >
            <ShoppingBag size={18} />
            BAG (0)
          </button>
          <button
            type="button"
            aria-label={isEditing ? "Exit edit mode" : "Edit page"}
            title={isEditing ? "Exit edit mode" : "Edit page"}
            onClick={toggleEditing}
            className={`transition-colors ${
              isEditing
                ? "text-foreground"
                : "text-muted-foreground hover:text-foreground"
            }`}
            data-ocid="nav.toggle"
          >
            {isEditing ? <X size={17} /> : <Pencil size={17} />}
          </button>
        </div>

        <button
          type="button"
          className="md:hidden text-foreground"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
          data-ocid="nav.toggle"
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-background border-t border-border px-6 py-4 flex flex-col gap-4">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="font-sans text-xs font-medium tracking-[0.12em] uppercase text-muted-foreground hover:text-foreground transition-colors"
              data-ocid="nav.link"
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
