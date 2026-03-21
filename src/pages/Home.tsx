import React from "react";
import {
  CalendarDays,
  Clock3,
  Flame,
  Gamepad2,
  MapPin,
  Phone,
  Plus,
  Star,
  Users,
} from "lucide-react";
import { motion } from "framer-motion";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";

type Combo = {
  name: string;
  price: string;
  label: string;
  serves: string;
  contents: string[];
  description: string;
};

const comboSections: { title: string; eyebrow: string; combos: Combo[] }[] = [
  {
    title: "Budget Combos",
    eyebrow: "₹249 - ₹299",
    combos: [
      {
        name: "Solo Killer Box",
        price: "₹249",
        label: "💥 Most Value",
        serves: "Perfect for 1",
        contents: ["3 Chicken Fingers", "Curly Fries", "Coke / Pepsi"],
        description:
          "Golden crispy fingers, curly fries, and a chilled drink. The perfect hunger killer at entry price.",
      },
      {
        name: "Starter Crunch Box",
        price: "₹299",
        label: "Late Night Combo",
        serves: "Perfect for 1",
        contents: ["Popcorn Chicken", "Toasted Bread with Honey Butter", "Coke / Pepsi"],
        description:
          "Juicy bite-sized crunch with sweet buttery toast and a cold drink. Easy to finish, hard to forget.",
      },
    ],
  },
  {
    title: "Power Combos",
    eyebrow: "₹299 - ₹399",
    combos: [
      {
        name: "Loaded Cravings Combo",
        price: "₹349",
        label: "🔥 Best Seller",
        serves: "Perfect for 1",
        contents: ["4 Chicken Fingers", "Curly Fries", "Toasted Bread with Honey Butter", "Coke / Pepsi"],
        description:
          "Big crunch, soft honey butter toast, and fries on the side. Built for serious cravings, not small moods.",
      },
      {
        name: "Wingman Feast",
        price: "₹349",
        label: "Perfect for 1",
        serves: "Perfect for 1",
        contents: ["6 Honey Glazed Wings", "Curly Fries", "Coke / Pepsi"],
        description:
          "Sticky honey glazed wings with crisp fries and a chilled drink. Sweet, juicy, and dangerously repeatable.",
      },
      {
        name: "Respawn Combo",
        price: "₹399",
        label: "⚡ Gamer Combo",
        serves: "Perfect for 1",
        contents: ["3 Chicken Fingers", "Popcorn Chicken", "Curly Fries", "Coke / Pepsi"],
        description:
          "Crunchy fingers, snackable popcorn chicken, and fries that keep the session going. Zero pause, full attack.",
      },
    ],
  },
  {
    title: "Feast Combos",
    eyebrow: "₹399 - ₹499",
    combos: [
      {
        name: "Double Trouble Box",
        price: "₹399",
        label: "Perfect for 2",
        serves: "Perfect for 2",
        contents: ["6 Chicken Fingers", "2 Curly Fries", "2 Coke / Pepsi"],
        description:
          "A clean, satisfying two-person combo with pure crispy comfort. High quantity, easy win, zero wasted spend.",
      },
      {
        name: "Honey Heat Duo",
        price: "₹449",
        label: "🔥 Best Seller",
        serves: "Perfect for 2",
        contents: ["6 Honey Glazed Wings", "Popcorn Chicken", "Toasted Bread with Honey Butter", "2 Coke / Pepsi"],
        description:
          "Sticky wings, crunchy popcorn chicken, sweet toast, and drinks for two. The kind of combo that disappears fast.",
      },
      {
        name: "Ultimate Chicken Attack",
        price: "₹499",
        label: "Late Night Combo",
        serves: "Perfect for 2",
        contents: [
          "4 Chicken Fingers",
          "6 Honey Glazed Wings",
          "Popcorn Chicken",
          "Curly Fries",
          "Toasted Bread with Honey Butter",
          "2 Coke / Pepsi",
        ],
        description:
          "Multiple proteins, real crunch, sweet heat, fries, toast, and drinks. This is the all-in box for full-blown hunger.",
      },
    ],
  },
];

const featuredCombos = [
  ["Solo Killer Box", "₹249 Entry Combo", "https://source.unsplash.com/1200x900/?fried-chicken,combo&sig=21"],
  ["Loaded Cravings Combo", "🔥 Best Seller", "https://source.unsplash.com/1200x900/?crispy-chicken,fries&sig=22"],
  ["Respawn Combo", "⚡ Gamer Combo", "https://source.unsplash.com/1200x900/?fried-chicken,cola&sig=23"],
  ["Ultimate Chicken Attack", "Perfect for 2", "https://source.unsplash.com/1200x900/?chicken-basket,meal&sig=24"],
];

const testimonials = [
  [
    "The ₹249 box looks like a budget order and eats like a proper meal. Exactly what broke students want at midnight.",
    "Rahul, Bengaluru",
  ],
  [
    "Respawn Combo is stupidly good during gaming nights. Crunchy, filling, and nothing in it feels like filler.",
    "Aman, Pune",
  ],
  [
    "Ultimate Chicken Attack is the kind of combo two people open and go silent for five minutes.",
    "Sneha, Hyderabad",
  ],
  [
    "Loaded Cravings Combo is my repeat order. Crispy chicken, fries, bread, drink. Clean value, big satisfaction.",
    "Ishita, Mumbai",
  ],
];

const platformNotes = [
  "Combo-only menu for faster decisions",
  "Built for Swiggy and Zomato scanning behavior",
  "American-style fried chicken, Indian-friendly pricing",
];

const kitchenHubs = [
  ["Koramangala Dispatch Hub", "Trivandrum", "11:00 AM - 2:00 AM"],
  ["Madhapur Dispatch Hub", "Trivandrum", "11:00 AM - 2:00 AM"],
];

const reveal = {
  hidden: { opacity: 0, y: 30 },
  show: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { type: "spring", bounce: 0.22, duration: 1, delay },
  }),
};

const storyReveal = {
  hidden: (index = 0) => ({
    opacity: 0,
    y: 44,
    x: index % 2 === 0 ? -28 : 28,
    rotate: index % 2 === 0 ? -3 : 3,
    scale: 0.94,
  }),
  show: (index = 0) => ({
    opacity: 1,
    y: 0,
    x: 0,
    rotate: 0,
    scale: 1,
    transition: {
      type: "spring",
      bounce: 0.24,
      duration: 1.1,
      delay: index * 0.08,
    },
  }),
};

const cardClass =
  "rounded-[1.6rem] border-2 border-black bg-[var(--brand-surface)] shadow-[-6px_6px_0px_#000]";
const buttonClass =
  "inline-flex items-center justify-center rounded-xl border-2 border-black px-5 py-3 text-sm font-semibold shadow-[-3px_3px_0px_#000] transition duration-200 hover:-translate-y-1";

function SectionTitle({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.25 }}
      className="mx-auto mb-10 max-w-4xl text-center"
    >
      <motion.p variants={reveal} custom={0} className="mb-3 text-sm font-bold uppercase tracking-[0.28em] text-[var(--brand-primary)]">
        {eyebrow}
      </motion.p>
      <motion.h2 variants={reveal} custom={0.06} className="font-display text-4xl leading-none md:text-6xl">
        {title}
      </motion.h2>
      {description ? (
        <motion.p variants={reveal} custom={0.12} className="mx-auto mt-4 max-w-3xl text-lg text-[var(--brand-muted)]">
          {description}
        </motion.p>
      ) : null}
    </motion.div>
  );
}

const HomePage: React.FC = () => {
  return (
    <main className="overflow-x-hidden bg-[var(--brand-surface-alt)] text-[var(--brand-text)]">
      <Navbar />

      <div className="fixed bottom-6 left-4 z-50 hidden xl:block">
        <motion.a
          href="#order"
          initial={{ opacity: 0, y: 30, scale: 0.92 }}
          animate={{
            opacity: 1,
            y: [0, -6, 0],
            scale: 1,
            transition: {
              opacity: { type: "spring", bounce: 0.2, duration: 1 },
              scale: { type: "spring", bounce: 0.2, duration: 1 },
              y: { duration: 3.2, repeat: Infinity, ease: "easeInOut" },
            },
          }}
          className={`${cardClass} flex items-center gap-3 bg-[var(--brand-surface)] px-4 py-3`}
        >
          <span className="font-semibold">Open Menu</span>
          <span className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-black bg-[var(--brand-secondary)]">
            <Plus size={18} />
          </span>
        </motion.a>
      </div>

      <section
        id="home"
        className="relative overflow-hidden bg-[var(--brand-primary)] text-white"
      >
        <div className="absolute inset-0 opacity-10 [background-image:radial-gradient(#fff_1px,transparent_1px)] [background-size:18px_18px]" />
        <motion.div
          animate={{ x: [-14, 12, -14], y: [0, 12, 0], rotate: [0, 4, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute left-[-3rem] top-24 h-40 w-40 rounded-full border-2 border-black bg-[var(--brand-secondary-soft)] shadow-[-6px_6px_0px_#000]"
        />
        <motion.div
          animate={{ x: [10, -12, 10], y: [0, 14, 0], rotate: [0, -5, 0] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-10 right-[-2.5rem] h-28 w-28 rounded-full border-2 border-black bg-[var(--brand-primary-deep)] shadow-[-6px_6px_0px_#000]"
        />

        <div className="mx-auto grid min-h-[calc(100vh-74px)] max-w-7xl items-center gap-12 px-4 py-12 md:px-6 lg:grid-cols-[1.02fr_0.98fr] lg:py-16">
          <div className="relative z-10">
            <motion.div variants={reveal} initial="hidden" animate="show" custom={0} className="inline-flex items-center gap-3 rounded-full border-2 border-black bg-white px-4 py-2 text-sm font-bold uppercase tracking-[0.22em] text-[var(--brand-primary)] shadow-[-3px_3px_0px_#000]">
              <span>Combo-Only Cloud Kitchen</span>
              <span className="rounded-full bg-[var(--brand-secondary)] px-2 py-1 text-xs text-black">Swiggy / Zomato Ready</span>
            </motion.div>
            <motion.h1 variants={reveal} initial="hidden" animate="show" custom={0.08} className="mt-6 max-w-4xl font-display text-5xl leading-[0.9] md:text-7xl">
              COMBO KILLER MENU for broke nights, gamer hunger, and savage cravings.
            </motion.h1>
            <motion.p variants={reveal} initial="hidden" animate="show" custom={0.16} className="mt-5 max-w-2xl text-lg leading-8 text-[#e8f2ff] md:text-xl">
              American-style fried chicken combos with Indian affordability. Big crunch, loaded feel, and pricing that makes repeat orders easy.
            </motion.p>
            <motion.p variants={reveal} initial="hidden" animate="show" custom={0.24} className="mt-4 max-w-xl text-base leading-7 text-[#d8e9ff]">
              No single items. No boring choices. Just high-conversion combo boxes built to win on delivery apps.
            </motion.p>
            <motion.div variants={reveal} initial="hidden" animate="show" custom={0.32} className="mt-8 flex flex-wrap gap-4">
              <a href="#menu" className={`${buttonClass} bg-[var(--brand-secondary)] text-black`}>View Combos</a>
              <a href="#order" className={`${buttonClass} bg-white text-black`}>Start Order</a>
              <a href="#dispatch" className={`${buttonClass} bg-[var(--brand-primary-deep)] text-[var(--brand-secondary)]`}>Delivery Hubs</a>
            </motion.div>
            <motion.div variants={reveal} initial="hidden" animate="show" custom={0.4} className="mt-10 grid max-w-2xl gap-4 sm:grid-cols-3">
              {[
                ["₹249", "Entry combo that still feels loaded"],
                ["3 Tiers", "Budget, power, and feast pricing"],
                ["2 Platforms", "Built to scan fast on Swiggy / Zomato"],
              ].map(([value, label]) => (
                <div key={label} className={`${cardClass} bg-[var(--brand-surface-strong)] p-4 text-[var(--brand-text)]`}>
                  <p className="text-3xl font-bold">{value}</p>
                  <p className="mt-1 text-sm font-medium">{label}</p>
                </div>
              ))}
            </motion.div>
          </div>

          <motion.div variants={reveal} initial="hidden" animate="show" custom={0.22} className="relative z-10">
            <div className="relative mx-auto max-w-[42rem]">
              <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }} className="absolute -left-6 top-8 hidden w-48 rounded-[1.35rem] border-2 border-black bg-[var(--brand-surface)] p-4 text-[var(--brand-text)] shadow-[-6px_6px_0px_#000] md:block">
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--brand-primary)]">₹249 hero combo</p>
                <p className="mt-2 font-display text-2xl leading-none">Solo Killer Box</p>
                <p className="mt-2 text-sm text-[var(--brand-muted)]">The entry combo that looks cheap but eats premium.</p>
              </motion.div>
              <div className="relative rounded-[2rem] border-2 border-black bg-[var(--brand-surface-strong)] p-4 shadow-[-10px_10px_0px_#000]">
                <motion.img
                  src="https://source.unsplash.com/1400x1200/?fried-chicken,combo-meal&sig=30"
                  alt="Featured fried chicken combo meal"
                  animate={{ y: [0, -8, 0], rotate: [0, 0.8, 0], scale: [1, 1.02, 1] }}
                  transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut" }}
                  className="h-[26rem] w-full rounded-[1.5rem] object-cover md:h-[36rem]"
                />
              </div>
              <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }} className="absolute -bottom-6 right-4 w-60 rounded-[1.35rem] border-2 border-black bg-[var(--brand-surface)] p-4 text-[var(--brand-text)] shadow-[-6px_6px_0px_#000]">
                <div className="flex items-center justify-between gap-3">
                  <p className="font-display text-2xl leading-none">Ultimate Chicken Attack</p>
                  <span className="rounded-full border-2 border-black bg-[var(--brand-secondary)] px-2 py-1 text-xs font-bold uppercase text-black">₹499</span>
                </div>
                <p className="mt-2 text-sm text-[var(--brand-muted)]">Multiple proteins, fries, honey butter toast, and drinks for two. Built to end late-night debates.</p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      <section id="menu" className="relative overflow-hidden px-4 py-20 md:px-6">
        <div className="absolute inset-0 opacity-5">
          <img src="https://framerusercontent.com/images/VhpzSOcEhk5848n02q7xXFqm9K8.svg?width=2003&height=1396" alt="" className="h-full w-full object-cover" />
        </div>
        <div className="relative mx-auto max-w-7xl">
          <SectionTitle
            eyebrow="COMBO KILLER MENU"
            title="Combo-only design, delivery-first pricing, zero menu confusion"
            description="Every card here is a complete meal. One protein, one side, one drink in most combos, and bigger price points only when the quantity truly feels bigger."
          />

          <div className="space-y-10">
            {comboSections.map((section, sectionIndex) => (
              <motion.section
                key={section.title}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.12 }}
                variants={reveal}
                custom={sectionIndex * 0.06}
                className={`${cardClass} overflow-hidden`}
              >
                <div className="border-b-2 border-black bg-[var(--brand-primary)] px-6 py-5 text-white md:px-8">
                  <p className="text-sm font-bold uppercase tracking-[0.25em] text-[var(--brand-secondary-soft)]">{section.eyebrow}</p>
                  <h3 className="mt-2 font-display text-4xl leading-none">{section.title}</h3>
                </div>

                <div className="grid gap-6 p-6 md:p-8 lg:grid-cols-3">
                  {section.combos.map((combo, comboIndex) => (
                    <motion.article
                      key={combo.name}
                      variants={storyReveal}
                      custom={comboIndex}
                      whileHover={{ y: -10, rotate: comboIndex % 2 === 0 ? -1 : 1 }}
                      className="rounded-[1.35rem] border-2 border-black bg-[var(--brand-surface-strong)] p-5 shadow-[-5px_5px_0px_#000]"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div>
                          <p className="rounded-full border-2 border-black bg-white px-3 py-1 text-xs font-bold uppercase tracking-[0.14em] text-[var(--brand-primary)]">
                            {combo.label}
                          </p>
                          <h4 className="mt-3 font-display text-3xl leading-none">{combo.name}</h4>
                        </div>
                        <div className="rounded-xl border-2 border-black bg-[var(--brand-secondary)] px-4 py-3 text-center text-black shadow-[-3px_3px_0px_#000]">
                          <p className="text-xs font-bold uppercase tracking-[0.16em]">Price</p>
                          <p className="text-2xl font-extrabold">{combo.price}</p>
                        </div>
                      </div>

                      <p className="mt-3 text-sm font-semibold uppercase tracking-[0.2em] text-[var(--brand-primary)]">{combo.serves}</p>
                      <p className="mt-4 text-base leading-7 text-[var(--brand-muted)]">{combo.description}</p>

                      <div className="mt-5 rounded-[1rem] border-2 border-black bg-white p-4">
                        <p className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--brand-primary)]">Contents</p>
                        <ul className="mt-3 space-y-2 text-sm font-medium text-[var(--brand-text)]">
                          {combo.contents.map((item) => (
                            <li key={item} className="flex items-start gap-2">
                              <span className="mt-1 h-2 w-2 rounded-full bg-[var(--brand-secondary)]" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </motion.article>
                  ))}
                </div>
              </motion.section>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[var(--brand-surface-strong)] px-4 py-20 md:px-6">
        <div className="mx-auto max-w-7xl">
          <SectionTitle
            eyebrow="Cravings Trigger"
            title="Fast-scanning combos that sell themselves in two seconds"
            description="The cards below act like visual hooks for delivery users: one best-value pick, one best seller, one gamer box, and one full feast."
          />
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {featuredCombos.map(([name, tag, image], index) => (
              <motion.article
                key={name}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.2 }}
                variants={storyReveal}
                custom={index}
                whileHover={{ y: -10, rotate: index % 2 === 0 ? -1.5 : 1.5 }}
                className={`${cardClass} overflow-hidden bg-[var(--brand-surface)]`}
              >
                <div className="relative h-64">
                  <motion.img
                    src={image}
                    alt={name}
                    className="h-full w-full object-cover"
                    animate={{ scale: [1, 1.04, 1] }}
                    transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: index * 0.2 }}
                  />
                  <div className="absolute inset-0 bg-black/45" />
                  <span className="absolute left-4 top-4 rounded-full border-2 border-black bg-[var(--brand-secondary)] px-3 py-1 text-xs font-bold uppercase text-black">
                    {tag}
                  </span>
                  <div className="absolute inset-x-4 bottom-4">
                    <p className="font-display text-3xl leading-none text-white">{name}</p>
                  </div>
                </div>
                <div className="p-5">
                  <a href="#order" className={`${buttonClass} w-full bg-white`}>
                    Order now
                  </a>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section id="about-us" className="px-4 py-20 md:px-6">
        <div className="mx-auto grid max-w-7xl items-center gap-8 lg:grid-cols-[0.95fr_1.05fr]">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            variants={reveal}
            custom={0}
            className={`${cardClass} overflow-hidden bg-[var(--brand-surface-strong)]`}
          >
            <img
              src="https://source.unsplash.com/1400x1100/?fried-chicken,kitchen&sig=31"
              alt="Fried chicken cloud kitchen setup"
              className="h-full min-h-[22rem] w-full object-cover"
            />
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            variants={reveal}
            custom={0.08}
          >
            <p className="text-sm font-bold uppercase tracking-[0.28em] text-[var(--brand-primary)]">Street meets premium</p>
            <h2 className="mt-3 font-display text-4xl leading-none md:text-6xl">
              American fried chicken energy with Indian budget logic.
            </h2>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-[var(--brand-muted)]">
              Tenderz is built for students, gamers, late-night eaters, and budget-first food lovers who still want the order to feel heavy. That is why the menu is combo-only, scan-friendly, and priced around perceived value, not menu clutter.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              <div className={`${cardClass} bg-white p-4`}>
                <Star className="mb-3" />
                <p className="font-semibold">Combo-only simplicity</p>
              </div>
              <div className={`${cardClass} bg-white p-4`}>
                <Gamepad2 className="mb-3" />
                <p className="font-semibold">Gamer-night friendly</p>
              </div>
              <div className={`${cardClass} bg-white p-4`}>
                <Users className="mb-3" />
                <p className="font-semibold">Budget to feast tiers</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section id="order" className="bg-[var(--brand-primary-deep)] px-4 py-20 text-white md:px-6">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <motion.div initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }} variants={reveal} custom={0}>
            <p className="text-sm font-bold uppercase tracking-[0.28em] text-[var(--brand-secondary)]">Platform Optimization</p>
            <h2 className="mt-3 font-display text-4xl leading-none md:text-6xl">
              Built to convert fast on Swiggy and Zomato.
            </h2>
            <p className="mt-5 max-w-xl text-lg leading-8 text-[#d7e8ff]">
              Clean combo names, clear contents, fast price signals, and punchy descriptions keep users moving from scan to checkout without overthinking.
            </p>
            <div className="mt-8 grid gap-4">
              {platformNotes.map((note) => (
                <div key={note} className="rounded-[1.35rem] border border-[var(--brand-primary-soft)] bg-white/5 p-4">
                  <div className="flex items-start gap-3">
                    <Flame className="mt-1 text-[var(--brand-secondary)]" size={18} />
                    <p className="font-semibold">{note}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.form
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            variants={reveal}
            custom={0.1}
            className="rounded-[1.7rem] border-2 border-black bg-[var(--brand-surface)] p-6 text-[var(--brand-text)] shadow-[-8px_8px_0px_#000] md:p-8"
          >
            <div className="grid gap-4 md:grid-cols-2">
              {[
                ["Full Name*", "Arjun Mehta"],
                ["Phone Number*", "+91 98765 43210"],
                ["Area / Landmark*", "HSR Layout, Bengaluru"],
                ["No. of Combos*", "2"],
              ].map(([label, placeholder]) => (
                <label key={label} className="block">
                  <span className="mb-2 block text-sm font-semibold">{label}</span>
                  <input className="w-full rounded-xl border-2 border-black px-4 py-3 outline-none" placeholder={placeholder} />
                </label>
              ))}
              <label className="block">
                <span className="mb-2 block text-sm font-semibold">Preferred Date*</span>
                <div className="relative">
                  <input className="w-full rounded-xl border-2 border-black px-4 py-3 pr-11 outline-none" placeholder="Tonight" />
                  <CalendarDays className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2" size={18} />
                </div>
              </label>
              <label className="block">
                <span className="mb-2 block text-sm font-semibold">Preferred Time*</span>
                <div className="relative">
                  <input className="w-full rounded-xl border-2 border-black px-4 py-3 pr-11 outline-none" placeholder="11:30 PM" />
                  <Clock3 className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2" size={18} />
                </div>
              </label>
            </div>

            <label className="mt-4 block">
              <span className="mb-2 block text-sm font-semibold">Special requests</span>
              <textarea
                rows={4}
                className="w-full rounded-xl border-2 border-black px-4 py-3 outline-none"
                placeholder="Less spice, extra tissues, party order, direct pickup timing..."
              />
            </label>

            <button type="submit" className={`${buttonClass} mt-5 w-full bg-[var(--brand-secondary)] text-black`}>
              Start Your Order
            </button>
          </motion.form>
        </div>
      </section>

      <section className="bg-[var(--brand-surface-strong)] px-4 py-20 md:px-6">
        <div className="mx-auto max-w-7xl">
          <SectionTitle
            eyebrow="Repeat-Order Proof"
            title="Truly loved by students, gamers, and late-night eaters"
          />
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {testimonials.map(([quote, name], index) => (
              <motion.article
                key={name}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.18 }}
                variants={reveal}
                custom={index * 0.06}
                className={`${cardClass} bg-[var(--brand-surface)] p-6 ${index % 2 === 1 ? "xl:translate-y-8" : ""}`}
              >
                <p className="text-4xl text-[var(--brand-primary)]">"</p>
                <p className="mt-3 text-base leading-7 text-[var(--brand-muted)]">{quote}</p>
                <p className="mt-6 font-bold">{name}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section id="dispatch" className="px-4 py-20 md:px-6">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            variants={reveal}
            custom={0}
            className={`${cardClass} bg-[var(--brand-secondary)] p-6`}
          >
            <p className="text-sm font-bold uppercase tracking-[0.26em] text-[var(--brand-primary)]">Why it converts</p>
            <h2 className="mt-3 font-display text-4xl leading-none">High perceived value without high kitchen stress.</h2>
            <div className="mt-6 space-y-4">
              {[
                "Entry combo priced at ₹249 to feel accessible and impulse-friendly.",
                "Mid-tier boxes stack quantity without expensive ingredients.",
                "Feast combos create obvious upgrade paths for pairs and groups.",
                "Every price point reads quickly and feels worth the spend.",
              ].map((point) => (
                <div key={point} className="rounded-[1.15rem] border-2 border-black bg-[var(--brand-surface)] p-4 shadow-[-4px_4px_0px_#000]">
                  <p className="font-semibold">{point}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            variants={reveal}
            custom={0.08}
          >
            <p className="text-sm font-bold uppercase tracking-[0.28em] text-[var(--brand-primary)]">Dispatch Network</p>
            <h2 className="mt-3 font-display text-4xl leading-none md:text-6xl">Cloud kitchen hubs in India</h2>
            <div className="mt-8 grid gap-6 md:grid-cols-2">
              {kitchenHubs.map(([title, address, hours]) => (
                <div key={title} className={`${cardClass} p-6`}>
                  <p className="font-display text-3xl leading-none">{title}</p>
                  <div className="mt-5 space-y-4 text-[var(--brand-muted)]">
                    <div className="flex items-start gap-3">
                      <MapPin className="mt-1 shrink-0" size={18} />
                      <p>{address}</p>
                    </div>
                    <div className="flex items-start gap-3">
                      <Clock3 className="mt-1 shrink-0" size={18} />
                      <p>{hours}</p>
                    </div>
                    <div className="flex items-start gap-3">
                      <Phone className="mt-1 shrink-0" size={18} />
                      <p>Delivery-first dispatch for Swiggy / Zomato</p>
                    </div>
                  </div>
                  <a href="#order" className={`${buttonClass} mt-6 bg-white`}>
                    Start Order
                  </a>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default HomePage;
