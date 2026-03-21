import { useState } from "react";
import { Menu } from "lucide-react";
import { motion } from "framer-motion";
import BrandMark from "./BrandMark";

const buttonClass =
  "inline-flex items-center justify-center rounded-xl border-2 border-black px-5 py-3 text-sm font-semibold shadow-[-3px_3px_0px_#000] transition duration-200 hover:-translate-y-1";

const navLinks = [
  ["Home", "#home"],
  ["About us", "#about-us"],
  ["Menu", "#menu"],
  ["Order", "#order"],
] as const;

function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b-2 border-black bg-[var(--brand-surface)]/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 md:px-6">
        <nav className="hidden items-center gap-3 lg:flex">
          {navLinks.slice(0, 2).map(([label, href]) => (
            <a key={label} href={href} className={`${buttonClass} bg-white`}>
              {label}
            </a>
          ))}
        </nav>

        <a href="#home" className="flex items-center justify-center" aria-label="Tenderz home">
          <BrandMark />
        </a>

        <nav className="hidden items-center gap-3 lg:flex">
          {navLinks.slice(2).map(([label, href]) => (
            <a key={label} href={href} className={`${buttonClass} bg-white`}>
              {label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          aria-label="Open menu"
          className={`${buttonClass} bg-white lg:hidden`}
          onClick={() => setMobileMenuOpen((open) => !open)}
        >
          <Menu size={18} />
        </button>
      </div>

      {mobileMenuOpen ? (
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -16 }}
          transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
          className="border-t-2 border-black bg-[var(--brand-surface)] px-4 py-4 lg:hidden"
        >
          <div className="grid gap-3">
            {navLinks.map(([label, href]) => (
              <a
                key={label}
                href={href}
                onClick={() => setMobileMenuOpen(false)}
                className={`${buttonClass} bg-white`}
              >
                {label}
              </a>
            ))}
          </div>
        </motion.div>
      ) : null}
    </header>
  );
}

export default Navbar;
