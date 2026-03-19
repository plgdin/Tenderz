import { Mail, Phone } from "lucide-react";
import { motion } from "framer-motion";
import BrandMark from "./BrandMark";

const buttonClass =
  "inline-flex items-center justify-center rounded-xl border-2 border-black px-5 py-3 text-sm font-semibold shadow-[-3px_3px_0px_#000] transition duration-200 hover:-translate-y-1";

const socialLinks = [
  ["Facebook", "https://www.facebook.com/", "https://framerusercontent.com/images/G0Jvt8hTKeSN6kczWVeeBC5eMks.png"],
  ["Instagram", "https://www.instagram.com/", "https://framerusercontent.com/images/a1dUReg5SzZwEp6PU0Jx24Ct2SU.png?width=76&height=76"],
  ["Tiktok", "https://www.tiktok.com/", "https://framerusercontent.com/images/Kov9Unqoh73QiNs9n3vvDWjVYQ.png?width=76&height=76"],
  ["Twitter/X", "https://x.com/", "https://framerusercontent.com/images/QKqddz0vxjbPewOy0zicWJqMVrA.png?width=76&height=76"],
] as const;

const reveal = {
  hidden: { opacity: 0, y: 30 },
  show: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { type: "spring", bounce: 0.2, duration: 1, delay },
  }),
};

function Footer() {
  return (
    <>
      <section className="overflow-hidden border-y-2 border-black bg-[#fab037]">
        <a
          href="https://www.swiggy.com/"
          target="_blank"
          rel="noreferrer"
          className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-4 py-5 md:px-6"
        >
          <div className="flex min-w-0 items-center gap-4">
            <span className="font-display text-3xl leading-none md:text-5xl">Order -</span>
            <span className="rounded-xl border-2 border-black bg-white px-4 py-2 font-display text-2xl leading-none shadow-[-3px_3px_0px_#000] md:text-3xl">
              Swiggy
            </span>
          </div>
          <span className="hidden rounded-full border-2 border-black bg-white px-4 py-2 text-sm font-semibold shadow-[-3px_3px_0px_#000] md:inline-flex">
            Order Fresh Tenderz On Swiggy
          </span>
        </a>
      </section>

      <footer className="relative overflow-hidden bg-[#3d2101] px-4 py-20 text-[#f8f4e0] md:px-6">
        <div className="absolute inset-0 opacity-15">
          <img
            src="https://framerusercontent.com/images/VhpzSOcEhk5848n02q7xXFqm9K8.svg?width=2003&height=1396"
            alt=""
            className="h-full w-full object-cover"
          />
        </div>
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "url(https://framerusercontent.com/images/xIlKOpnZpPGOYKJpDIxVpP6mfM.svg?width=80&height=120)",
            backgroundRepeat: "repeat",
            backgroundSize: "12px auto",
          }}
        />
        <div className="relative mx-auto max-w-7xl">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.25 }}
            className="grid gap-8 border-b border-[#7d5724] pb-10 lg:grid-cols-[0.9fr_1.1fr]"
          >
            <div>
              <motion.div variants={reveal} custom={0}>
                <BrandMark withText />
              </motion.div>
              <motion.h2
                variants={reveal}
                custom={0.06}
                className="mt-5 max-w-xl font-display text-4xl leading-none md:text-6xl"
              >
                Ready to Grab a Box of Happiness?
              </motion.h2>
            </div>
            <div>
              <motion.div variants={reveal} custom={0.12} className="flex flex-wrap gap-4">
                <a href="#order" className={`${buttonClass} bg-[#fab037] text-black`}>
                  Start Order
                </a>
                <a href="#menu" className={`${buttonClass} bg-white text-black`}>
                  View Menu
                </a>
              </motion.div>
              <motion.div
                variants={reveal}
                custom={0.18}
                className="mt-8 flex flex-wrap items-center gap-4 text-sm font-semibold uppercase tracking-[0.2em] text-[#f3dfb8]"
              >
                <span>Follow the fun</span>
                <span className="rounded-full border border-[#7d5724] px-3 py-2">@TenderzHouse</span>
              </motion.div>
            </div>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            className="relative mt-10 grid gap-8 lg:grid-cols-[0.65fr_0.35fr]"
          >
            <motion.div variants={reveal} custom={0.04} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {socialLinks.map(([label, href, icon]) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-xl border border-[#7d5724] bg-[#fff4d6]/10 p-4"
                >
                  <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-md border-2 border-black bg-[#fffdf7] shadow-[-2px_2px_0px_#000]">
                    <img src={icon} alt={label} className="h-8 w-8 object-cover" />
                  </div>
                  <p>{label}</p>
                </a>
              ))}
            </motion.div>

            <motion.div variants={reveal} custom={0.1} className="rounded-[1.5rem] border border-[#7d5724] bg-[#fff4d6]/10 p-5">
              <p className="text-sm font-bold uppercase tracking-[0.25em] text-[#fab037]">Cloud Kitchen Delivery</p>
              <p className="mt-3 font-display text-3xl leading-none">
                Built for Swiggy orders, quick dispatch, and fresh crispy tenderz.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <a
                  href="https://www.swiggy.com/"
                  target="_blank"
                  rel="noreferrer"
                  className={`${buttonClass} bg-[#fab037] text-black`}
                >
                  <Phone size={16} className="mr-2" />
                  Order on Swiggy
                </a>
                <a href="#menu" className={`${buttonClass} bg-white text-black`}>
                  View Menu
                </a>
              </div>
              <a
                href="mailto:hello@tenderzhouse.com"
                className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#f3dfb8] underline underline-offset-4"
              >
                <Mail size={16} />
                hello@tenderzhouse.com
              </a>
            </motion.div>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            variants={reveal}
            custom={0.12}
            className="relative mt-10 flex flex-col items-start justify-between gap-4 border-t border-[#7d5724] pt-6 text-sm text-[#f3dfb8] md:flex-row md:items-center"
          >
            <p>Tenderz keeps the same bold Framer-inspired visual system, now rebuilt for a delivery-first cloud kitchen.</p>
            <a href="#home" className="font-semibold underline decoration-[#fab037] underline-offset-4">
              Privacy Policy
            </a>
          </motion.div>
        </div>
      </footer>
    </>
  );
}

export default Footer;
