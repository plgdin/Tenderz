import React from "react";
import {
  CalendarDays,
  Clock3,
  MapPin,
  Phone,
  Plus,
  Star,
  Users,
} from "lucide-react";
import { motion } from "framer-motion";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";

const menuSections = [
  {
    title: "Signature Tenderz",
    items: [
      ["Buttermilk Original", "Classic crispy chicken tenderz with a gentle pepper finish and flaky crunch.", "$8.99", "$14.99"],
      ["Nashville Heat", "Fiery red hot tenderz brushed with cayenne oil and finished with pickles.", "$9.99", "$15.99"],
      ["Garlic Pepper Crunch", "Golden strips tossed in cracked pepper butter and roasted garlic dust.", "$9.49", "$15.49"],
      ["Smoky BBQ Tenderz", "Sweet smoky glaze, charred edges, and a sticky finish made for dipping.", "$9.79", "$15.79"],
    ],
  },
  {
    title: "Loaded Meals",
    items: [
      ["Honey Buffalo Basket", "Tenderz glazed in honey buffalo with fries, slaw, and house ranch.", "$11.99", "$17.99"],
      ["Korean Sticky Box", "Double-fried bites coated in sweet soy heat with sesame and scallions.", "$12.49", "$18.49"],
      ["Tenderz & Waffles", "Crispy strips over mini waffles with maple chili butter on the side.", "$12.99", "$18.99"],
      ["Loaded Tender Fries", "Seasoned fries, chopped crispy chicken, comeback sauce, and pickled slaw.", "$10.99", "$16.99"],
    ],
  },
];

const topPicks = [
  ["Nashville heat stack", "Hot", "https://source.unsplash.com/1200x900/?fried-chicken,tenders&sig=1"],
  ["Honey butter basket", "Crowd favorite", "https://source.unsplash.com/1200x900/?crispy-chicken,fries&sig=2"],
  ["Triple dip tender tray", "Saucy", "https://source.unsplash.com/1200x900/?chicken-tenders,basket&sig=3"],
  ["Smoky BBQ crunch", "Smoky", "https://source.unsplash.com/1200x900/?bbq-chicken,fried-chicken&sig=4"],
];

const testimonials = [
  ["The crunch is unreal. You hear it before you even take the first bite, and the comeback sauce seals the deal.", "Mark, Vermont"],
  ["I tried the Nashville Heat tenderz once and now every Friday dinner plan is already decided.", "Amanda Reed, Tokyo"],
  ["That honey butter basket is the kind of comfort food you think about on the drive home.", "Sneha T., New York"],
  ["Fast delivery, super fresh, and still crispy when it lands. That is hard to do and they nail it.", "Billy Vasquez, California"],
];

const offers = [
  "Free fries with any 6-piece Tenderz box!",
  "Buy 1 Get 1 Free every Wednesday after 6 PM!",
  "Flat 20% Off on your first online tender order!",
  "Weekend combo - 2 loaded boxes + 4 dips @ $25!",
];

const locations = [
  ["Downtown Tenderz Bar", "7428 Sunset Blvd, Los Angeles, CA 90028", "(213) 555-1299", "Mon - Sun: 11:00 AM - 10:30 PM"],
  ["Beachside Crunch House", "1501 Ocean Front Walk, Venice, CA 90291", "(310) 555-7890", "Mon - Sun: 12:00 PM - 11:00 PM"],
];

const reveal = {
  hidden: { opacity: 0, y: 30 },
  show: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { type: "spring", bounce: 0.2, duration: 1, delay },
  }),
};

const storyReveal = {
  hidden: (index = 0) => ({
    opacity: 0,
    y: 48,
    x: index % 2 === 0 ? -30 : 30,
    rotate: index % 2 === 0 ? -4 : 4,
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
      bounce: 0.22,
      duration: 1.1,
      delay: index * 0.08,
    },
  }),
};

const cardClass =
  "rounded-[1.5rem] border-2 border-black bg-[#fffdf7] shadow-[-6px_6px_0px_#000]";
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
      className="mx-auto mb-10 max-w-3xl text-center"
    >
      <motion.p variants={reveal} custom={0} className="mb-3 text-sm font-bold uppercase tracking-[0.28em] text-[#c56714]">
        {eyebrow}
      </motion.p>
      <motion.h2 variants={reveal} custom={0.06} className="font-display text-4xl leading-none md:text-6xl">
        {title}
      </motion.h2>
      {description ? (
        <motion.p variants={reveal} custom={0.12} className="mt-4 text-lg text-[#5b4122]">
          {description}
        </motion.p>
      ) : null}
    </motion.div>
  );
}

const HomePage: React.FC = () => {
  return (
    <main className="overflow-x-hidden bg-[#fffdf7] text-[#3d2101]">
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
          className={`${cardClass} flex items-center gap-3 px-4 py-3`}
        >
          <span className="font-semibold">Order Now</span>
          <span className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-black bg-[#fab037]">
            <Plus size={18} />
          </span>
        </motion.a>
      </div>

      <section id="home" className="relative overflow-hidden bg-[linear-gradient(180deg,#ffb94a_0%,#ff9c2f_55%,#ff8d0c_100%)]">
        <div className="absolute inset-0 opacity-15 [background-image:radial-gradient(#000_1px,transparent_1px)] [background-size:18px_18px]" />
        <motion.div
          animate={{ x: [-12, 12, -12], y: [0, 14, 0], rotate: [0, 4, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute left-[-3rem] top-24 h-40 w-40 rounded-full border-2 border-black bg-[#fff4d6] shadow-[-6px_6px_0px_#000]"
        />
        <motion.div
          animate={{ x: [10, -12, 10], y: [0, 12, 0], rotate: [0, -5, 0] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-10 right-[-2.5rem] h-28 w-28 rounded-full border-2 border-black bg-[#3d2101] shadow-[-6px_6px_0px_#000]"
        />

        <div className="mx-auto grid min-h-[calc(100vh-74px)] max-w-7xl items-center gap-12 px-4 py-12 md:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:py-16">
          <div className="relative z-10">
            <motion.div variants={reveal} initial="hidden" animate="show" custom={0} className="inline-flex items-center gap-3 rounded-full border-2 border-black bg-[#fff4d6] px-4 py-2 text-sm font-bold uppercase tracking-[0.22em] shadow-[-3px_3px_0px_#000]">
              <span>Tenderz Lovers Choice</span>
              <span className="rounded-full bg-[#fab037] px-2 py-1 text-xs text-black">Order on -</span>
            </motion.div>
            <motion.h1 variants={reveal} initial="hidden" animate="show" custom={0.08} className="mt-6 max-w-3xl font-display text-5xl leading-[0.9] md:text-7xl">
              Crunch it. Dip it. Crave it all over again.
            </motion.h1>
            <motion.p variants={reveal} initial="hidden" animate="show" custom={0.16} className="mt-5 max-w-2xl text-lg leading-8 text-[#4b2b07] md:text-xl">
              Golden tenderz. Bold dips. Zero regrets.
            </motion.p>
            <motion.p variants={reveal} initial="hidden" animate="show" custom={0.24} className="mt-4 max-w-xl text-base leading-7 text-[#5b4122]">
              Every basket lands like the first scene in a comfort-food story.
            </motion.p>
            <motion.div variants={reveal} initial="hidden" animate="show" custom={0.32} className="mt-8 flex flex-wrap gap-4">
              <a href="#order" className={`${buttonClass} bg-[#fab037]`}>Start Order</a>
              <a href="#menu" className={`${buttonClass} bg-white`}>View Menu</a>
              <a href="#locations" className={`${buttonClass} bg-[#3d2101] text-[#fab037]`}>Cloud Kitchen</a>
            </motion.div>
            <motion.div variants={reveal} initial="hidden" animate="show" custom={0.4} className="mt-10 grid max-w-2xl gap-4 sm:grid-cols-3">
              {[
                ["18+", "Tender boxes and loaded sides"],
                ["30m", "Fresh pickup and delivery"],
                ["4.9", "Loved by crispy chicken fans"],
              ].map(([value, label]) => (
                <div key={label} className={`${cardClass} bg-[#fff4d6] p-4`}>
                  <p className="text-3xl font-bold">{value}</p>
                  <p className="mt-1 text-sm font-medium">{label}</p>
                </div>
              ))}
            </motion.div>
          </div>

          <motion.div variants={reveal} initial="hidden" animate="show" custom={0.22} className="relative z-10">
            <div className="relative mx-auto max-w-[42rem]">
              <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }} className="absolute -left-6 top-8 hidden w-44 rounded-[1.35rem] border-2 border-black bg-[#fffdf7] p-4 shadow-[-6px_6px_0px_#000] md:block">
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#c56714]">Order now</p>
                <p className="mt-2 font-display text-2xl leading-none">Story bites from our fryer</p>
              </motion.div>
              <div className="relative rounded-[2rem] border-2 border-black bg-[#fff4d6] p-4 shadow-[-10px_10px_0px_#000]">
                <motion.img
                  src="https://source.unsplash.com/1400x1200/?fried-chicken,tenders&sig=10"
                  alt="Tenderz featured platter"
                  animate={{ y: [0, -8, 0], rotate: [0, 0.8, 0], scale: [1, 1.02, 1] }}
                  transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut" }}
                  className="h-[26rem] w-full rounded-[1.5rem] object-cover md:h-[36rem]"
                />
              </div>
              <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }} className="absolute -bottom-6 right-4 w-52 rounded-[1.35rem] border-2 border-black bg-[#fffdf7] p-4 shadow-[-6px_6px_0px_#000]">
                <div className="flex items-center justify-between">
                  <p className="font-display text-2xl leading-none">Honey butter basket</p>
                  <span className="rounded-full border-2 border-black bg-[#fab037] px-2 py-1 text-xs font-bold uppercase">Hot</span>
                </div>
                <p className="mt-2 text-sm text-[#5b4122]">Nashville heat stack and smoky BBQ crunch follow right behind.</p>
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
            eyebrow="Signature Menu"
            title="Where every tender basket tells a story"
            description="Crispy layers, bold sauces, and stacked combos now carry the same visual system, just with a full chicken tenderz identity."
          />

          <div className="grid gap-8 xl:grid-cols-[1fr_1fr_0.8fr]">
            {menuSections.map((section, sectionIndex) => (
              <motion.div
                key={section.title}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.15 }}
                variants={reveal}
                custom={sectionIndex * 0.08}
                className={`${cardClass} p-6 md:p-7`}
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-3xl">{section.title}</h3>
                  <div className="rounded-xl border-2 border-black bg-[#fab037] px-3 py-2 text-xs font-bold uppercase tracking-[0.18em]">
                    3 pcs / 6 pcs
                  </div>
                </div>

                <div className="mt-6 space-y-5">
                  {section.items.map(([name, description, regular, large]) => (
                    <div key={name} className="rounded-[1.2rem] border-2 border-black bg-[#fff4d6] p-4 shadow-[-4px_4px_0px_#000]">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <h4 className="font-display text-2xl leading-none">{name}</h4>
                          <p className="mt-2 text-sm leading-6 text-[#5b4122]">{description}</p>
                        </div>
                        <div className="min-w-[7rem] rounded-xl border-2 border-black bg-white p-3 text-right">
                          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8a5b22]">Price</p>
                          <p className="mt-1 text-sm font-bold">{regular}</p>
                          <p className="text-sm font-bold text-[#8a5b22]">{large}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}

            <motion.aside
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
              variants={reveal}
              custom={0.18}
              className={`${cardClass} bg-[#3d2101] p-6 text-[#f8f4e0]`}
            >
              <div className="rounded-[1.2rem] border-2 border-[#fab037] bg-[#4a2a06] p-5">
                <p className="text-sm font-bold uppercase tracking-[0.25em] text-[#fab037]">Add-ons</p>
                <p className="mt-3 font-display text-3xl leading-none">Make it extra memorable</p>
              </div>

              <div className="mt-6 space-y-4">
                {[
                  ["House Ranch", "Cool, creamy ranch with pepper and herbs for a clean finish.", "$1.49"],
                  ["Hot Honey Drizzle", "Sweet heat that wakes up every crispy bite.", "$1.99"],
                  ["Pickle Slaw Cup", "Sharp, crunchy slaw that cuts through rich fried flavor.", "$2.49"],
                  ["Loaded Seasoned Fries", "A tray of crispy fries dusted with our signature spice mix.", "$3.99"],
                ].map(([name, description, price]) => (
                  <div key={name} className="rounded-[1.15rem] border border-[#7d5724] bg-[#fff4d6]/10 p-4">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="text-lg font-semibold">{name}</p>
                        <p className="mt-1 text-sm leading-6 text-[#f3dfb8]">{description}</p>
                      </div>
                      <span className="rounded-lg bg-[#fab037] px-3 py-2 font-bold text-black">{price}</span>
                    </div>
                  </div>
                ))}
              </div>

              <a href="#order" className={`${buttonClass} mt-6 w-full bg-[#fab037] text-black`}>
                Add to Order
              </a>
            </motion.aside>
          </div>
        </div>
      </section>

      <section className="bg-[#f8f4e0] px-4 py-20 md:px-6">
        <div className="mx-auto max-w-7xl">
          <SectionTitle eyebrow="Top Picks" title="Delicious top picks from our fryer" />
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {topPicks.map(([title, tag, image], index) => (
              <motion.article
                key={title}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.2 }}
                variants={storyReveal}
                custom={index}
                whileHover={{ y: -10, rotate: index % 2 === 0 ? -1.5 : 1.5 }}
                className={`${cardClass} overflow-hidden bg-[#fff4d6]`}
              >
                <div className="relative h-64">
                  <motion.img
                    src={image}
                    alt={title}
                    className="h-full w-full object-cover"
                    animate={{ scale: [1, 1.04, 1] }}
                    transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: index * 0.2 }}
                  />
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_20%,rgba(0,0,0,0.55)_100%)]" />
                  <span className="absolute left-4 top-4 rounded-full border-2 border-black bg-[#fab037] px-3 py-1 text-xs font-bold uppercase">
                    {tag}
                  </span>
                  <div className="absolute inset-x-4 bottom-4">
                    <p className="font-display text-3xl leading-none text-white">{title}</p>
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
            className={`${cardClass} overflow-hidden bg-[#fff4d6]`}
          >
            <img
              src="https://source.unsplash.com/1400x1100/?restaurant-kitchen,fried-chicken&sig=11"
              alt="Restaurant kitchen and chicken tender tray"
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
            <p className="text-sm font-bold uppercase tracking-[0.28em] text-[#c56714]">About us</p>
            <h2 className="mt-3 font-display text-4xl leading-none md:text-6xl">Golden crunch. Bold dips. No regrets forever more.</h2>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-[#5b4122]">
              Tenderz is built around that same playful, oversized storytelling style, only now every headline, card,
              and image is focused on crispy chicken, glossy sauces, and the kind of comfort-food moments that deserve a dramatic reveal.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              <div className={`${cardClass} bg-white p-4`}>
                <Star className="mb-3" />
                <p className="font-semibold">Fresh from the fryer</p>
              </div>
              <div className={`${cardClass} bg-white p-4`}>
                <Clock3 className="mb-3" />
                <p className="font-semibold">Fast dispatch and pickup</p>
              </div>
              <div className={`${cardClass} bg-white p-4`}>
                <Users className="mb-3" />
                <p className="font-semibold">Made for groups and families</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section id="order" className="bg-[#3d2101] px-4 py-20 text-[#f8f4e0] md:px-6">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <motion.div initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }} variants={reveal} custom={0}>
            <p className="text-sm font-bold uppercase tracking-[0.28em] text-[#fab037]">Cloud Kitchen Orders</p>
            <h2 className="mt-3 font-display text-4xl leading-none md:text-6xl">Place your tenderz order before the craving gets louder</h2>
            <p className="mt-5 max-w-xl text-lg leading-8 text-[#f3dfb8]">
              Tenderz is a cloud kitchen built for Swiggy and direct pickup orders. Choose your box, add your dips, and let the crispy part of the story arrive right on cue.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-[1.35rem] border border-[#7d5724] bg-[#fff4d6]/10 p-4">
                <Phone className="mb-3 text-[#fab037]" />
                <p className="font-semibold">Swiggy and direct pickup available</p>
              </div>
              <div className="rounded-[1.35rem] border border-[#7d5724] bg-[#fff4d6]/10 p-4">
                <Clock3 className="mb-3 text-[#fab037]" />
                <p className="font-semibold">Mon - Sun: 11:00 AM - 10:30 PM dispatch window</p>
              </div>
            </div>
          </motion.div>

          <motion.form
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            variants={reveal}
            custom={0.1}
            className="rounded-[1.7rem] border-2 border-black bg-[#fffdf7] p-6 text-[#3d2101] shadow-[-8px_8px_0px_#000] md:p-8"
          >
            <div className="grid gap-4 md:grid-cols-2">
              {[
                ["Full Name*", "Alex Johnson"],
                ["Phone number*", "(555) 555-5555"],
                ["Email address*", "hello@example.com"],
                ["Number of guests*", "4"],
              ].map(([label, placeholder]) => (
                <label key={label} className="block">
                  <span className="mb-2 block text-sm font-semibold">{label}</span>
                  <input className="w-full rounded-xl border-2 border-black px-4 py-3 outline-none" placeholder={placeholder} />
                </label>
              ))}
              <label className="block">
                <span className="mb-2 block text-sm font-semibold">Date*</span>
                <div className="relative">
                  <input className="w-full rounded-xl border-2 border-black px-4 py-3 pr-11 outline-none" placeholder="Friday, March 21" />
                  <CalendarDays className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2" size={18} />
                </div>
              </label>
              <label className="block">
                <span className="mb-2 block text-sm font-semibold">Time*</span>
                <div className="relative">
                  <input className="w-full rounded-xl border-2 border-black px-4 py-3 pr-11 outline-none" placeholder="7:30 PM" />
                  <Clock3 className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2" size={18} />
                </div>
              </label>
            </div>

            <label className="mt-4 block">
              <span className="mb-2 block text-sm font-semibold">Special requests</span>
              <textarea rows={4} className="w-full rounded-xl border-2 border-black px-4 py-3 outline-none" placeholder="Extra dip cups, less spice, pickup timing, party order notes..." />
            </label>

            <button type="submit" className={`${buttonClass} mt-5 w-full bg-[#fab037] text-black`}>
              Start Your Order
            </button>
          </motion.form>
        </div>
      </section>

      <section className="bg-[#fff4d6] px-4 py-20 md:px-6">
        <div className="mx-auto max-w-7xl">
          <SectionTitle eyebrow="Testimonials" title="Truly Loved by People Like You" />
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {testimonials.map(([quote, name], index) => (
              <motion.article
                key={name}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.18 }}
                variants={reveal}
                custom={index * 0.06}
                className={`${cardClass} bg-[#fffdf7] p-6 ${index % 2 === 1 ? "xl:translate-y-8" : ""}`}
              >
                <p className="text-4xl text-[#c56714]">"</p>
                <p className="mt-3 text-base leading-7 text-[#4b2b07]">{quote}</p>
                <p className="mt-6 font-bold">{name}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-20 md:px-6">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <motion.div initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }} variants={reveal} custom={0} className={`${cardClass} bg-[#fab037] p-6`}>
            <p className="text-sm font-bold uppercase tracking-[0.26em] text-[#7a4300]">Hot Deals</p>
            <h2 className="mt-3 font-display text-4xl leading-none">Weekly tenderz deals worth showing up hungry for</h2>
            <div className="mt-6 space-y-4">
              {offers.map((offer) => (
                <div key={offer} className="rounded-[1.15rem] border-2 border-black bg-[#fff4d6] p-4 shadow-[-4px_4px_0px_#000]">
                  <p className="font-semibold">{offer}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div id="locations" initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }} variants={reveal} custom={0.08}>
            <p className="text-sm font-bold uppercase tracking-[0.28em] text-[#c56714]">Where We Dispatch From</p>
            <h2 className="mt-3 font-display text-4xl leading-none md:text-6xl">Our cloud kitchen hubs</h2>
            <div className="mt-8 grid gap-6 md:grid-cols-2">
              {locations.map(([title, address, phone, hours]) => (
                <div key={title} className={`${cardClass} p-6`}>
                  <p className="font-display text-3xl leading-none">{title}</p>
                  <div className="mt-5 space-y-4 text-[#5b4122]">
                    <div className="flex items-start gap-3"><MapPin className="mt-1 shrink-0" size={18} /><p>{address}</p></div>
                    <div className="flex items-start gap-3"><Phone className="mt-1 shrink-0" size={18} /><p>{phone}</p></div>
                    <div className="flex items-start gap-3"><Clock3 className="mt-1 shrink-0" size={18} /><p>{hours}</p></div>
                  </div>
                  <a href="#order" className={`${buttonClass} mt-6 bg-white`}>Start Order</a>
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
