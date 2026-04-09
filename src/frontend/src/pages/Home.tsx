import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import { useState } from "react";

const benefits = [
  {
    icon: "📅",
    title: "Stay Organized",
    desc: "Keep your schedule, notes, and goals neatly in one place.",
  },
  {
    icon: "📓",
    title: "Premium Long Notebooks",
    desc: "Real academic use, real quality. Long-size format that fits your notes.",
  },
  {
    icon: "🎨",
    title: "Beautiful Aesthetic Designs",
    desc: "Covers you'll actually be proud to carry around campus.",
  },
  {
    icon: "📱",
    title: "Bonus Digital Tools",
    desc: "QR codes unlock planners, templates, and study games in select notebooks.",
  },
  {
    icon: "🎁",
    title: "Perfect for Gifting",
    desc: "Thoughtful, beautiful, and useful — the ideal gift for any student.",
  },
];

const productHighlights = [
  {
    category: "QR Interactive Notebooks",
    desc: "Notebooks that include QR codes linking to planners, templates, games, and productivity tools.",
    emoji: "📱",
    items: [
      {
        name: "Lavender Study Pro",
        price: "From $14",
        gradient: "linear-gradient(135deg, #c4b5fd, #a78bfa)",
      },
      {
        name: "Mint Fresh Planner",
        price: "From $13",
        gradient: "linear-gradient(135deg, #a7f3d0, #6ee7b7)",
      },
    ],
  },
  {
    category: "Regular Aesthetic Notebooks",
    desc: "Beautifully designed notebooks focused on simplicity and everyday writing.",
    emoji: "✏️",
    items: [
      {
        name: "Cloud Nine",
        price: "From $10",
        gradient: "linear-gradient(135deg, #bae6fd, #7dd3fc)",
      },
      {
        name: "Blossom",
        price: "From $10",
        gradient: "linear-gradient(135deg, #fbcfe8, #f9a8d4)",
      },
    ],
  },
];

const steps = [
  { n: "1", label: "Choose your notebook" },
  { n: "2", label: "Place a pre-order" },
  { n: "3", label: "We print locally and ship" },
  { n: "4", label: "Scan QR to unlock bonus tools (optional)" },
];

const testimonials = [
  {
    quote:
      "LiLLiY notebooks are honestly so aesthetic — I bring mine everywhere.",
    name: "Amara K.",
    role: "University Student",
    color: "#e9d8fd",
  },
  {
    quote: "The QR planner linked to my notebook saved my semester!",
    name: "Priya S.",
    role: "Pre-Med Student",
    color: "#d1fae5",
  },
  {
    quote: "Got these as gifts for my whole study group. Everyone loved them!",
    name: "Zoe T.",
    role: "High School Senior",
    color: "#fce7f3",
  },
];

const faqs = [
  {
    id: "qr-notebooks",
    q: "What are QR notebooks?",
    a: "QR notebooks include a printed QR code inside the cover. When scanned, it unlocks exclusive digital content like planners, study templates, games, and creative prompts — all designed to complement your notebook.",
  },
  {
    id: "qr-optional",
    q: "Do I need to scan the QR code to use the notebook?",
    a: "Not at all! The notebook works perfectly as a regular writing notebook. The QR code is an optional bonus feature for those who want extra digital tools.",
  },
  {
    id: "preorder-process",
    q: "How does pre-ordering work?",
    a: "You fill out our pre-order form with your details and notebook choice. We confirm your order, print it locally just for you, and ship it directly to your door.",
  },
  {
    id: "delivery-time",
    q: "How long does delivery take?",
    a: "Since each notebook is printed on demand, please allow 5–10 business days for printing and shipping. We'll keep you updated along the way!",
  },
  {
    id: "gifting",
    q: "Are these suitable for gifting?",
    a: "Absolutely! LiLLiY notebooks make beautiful, thoughtful gifts. The aesthetic designs and premium feel make them perfect for birthdays, graduations, and back-to-school.",
  },
];

const qrGridCells = [
  { key: "tl", bright: true },
  { key: "tm", bright: false },
  { key: "tr", bright: true },
  { key: "ml", bright: false },
  { key: "mm", bright: true },
  { key: "mr", bright: false },
  { key: "bl", bright: true },
  { key: "bm", bright: false },
  { key: "br", bright: true },
];

export default function Home() {
  const [openFaq, setOpenFaq] = useState<string | undefined>(undefined);

  return (
    <div className="overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative min-h-[calc(100vh-64px)] flex items-center px-4 sm:px-6 lg:px-8 py-16">
        {/* Decorative blobs */}
        <div
          className="blob"
          style={{
            width: 400,
            height: 400,
            background: "#A78BFA",
            top: "-80px",
            right: "10%",
          }}
        />
        <div
          className="blob"
          style={{
            width: 300,
            height: 300,
            background: "#7BE3C1",
            bottom: "10%",
            left: "-60px",
          }}
        />
        <div
          className="blob"
          style={{
            width: 200,
            height: 200,
            background: "#FFB7A6",
            top: "30%",
            left: "20%",
          }}
        />

        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
          {/* Left: Text */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <div
              className="inline-block px-3 py-1 rounded-pill text-xs font-semibold mb-4"
              style={{ background: "#e9d8fd", color: "#7c3aed" }}
            >
              ✨ Launching Soon
            </div>
            <h1
              className="text-5xl sm:text-6xl font-extrabold leading-tight mb-3"
              style={{ color: "#1F1B24" }}
            >
              LiLLiY <span style={{ color: "#A78BFA" }}>Notebooks</span>
            </h1>
            <p
              className="text-xl font-semibold mb-4"
              style={{ color: "#A78BFA" }}
            >
              Notebooks that do more than just write
            </p>
            <p className="text-base text-brand-muted leading-relaxed mb-8 max-w-md">
              Beautiful long-size notebooks designed for studying, productivity,
              and gifting. Some notebooks include optional QR-linked digital
              tools.
            </p>

            <div className="flex flex-wrap gap-3 mb-6">
              <Link
                to="/pre-order"
                className="px-6 py-3 rounded-pill font-semibold text-white text-sm transition-all duration-200 hover:opacity-90 hover:shadow-brand-lg"
                style={{ background: "#A78BFA" }}
                data-ocid="hero.primary_button"
              >
                Preorder Now
              </Link>
              <Link
                to="/pre-order"
                className="px-6 py-3 rounded-pill font-semibold text-sm border-2 transition-all duration-200 hover:bg-accent"
                style={{ borderColor: "#A78BFA", color: "#A78BFA" }}
                data-ocid="hero.secondary_button"
              >
                Join Waitlist
              </Link>
            </div>

            <div className="flex flex-wrap gap-2">
              {[
                "📚 Student-Focused",
                "✨ Aesthetic Designs",
                "📱 QR Digital Tools",
              ].map((badge) => (
                <span
                  key={badge}
                  className="px-3 py-1 rounded-pill text-xs font-medium"
                  style={{ background: "#e9d8fd", color: "#7c3aed" }}
                >
                  {badge}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Right: Notebook Illustration */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            className="flex justify-center lg:justify-end"
          >
            <div
              className="relative w-72 h-96 sm:w-80 sm:h-[420px] rounded-3xl shadow-brand-lg"
              style={{
                background:
                  "linear-gradient(145deg, #c4b5fd 0%, #a78bfa 40%, #FFB7A6 100%)",
              }}
            >
              <div
                className="absolute inset-4 rounded-2xl flex flex-col items-center justify-center gap-4"
                style={{
                  background: "rgba(255,255,255,0.18)",
                  backdropFilter: "blur(8px)",
                }}
              >
                <div className="text-6xl">📓</div>
                <div className="text-center">
                  <div className="font-bold text-white text-lg">LiLLiY</div>
                  <div className="text-white/80 text-xs mt-1">
                    Limited Edition
                  </div>
                </div>
                {/* QR code mock */}
                <div
                  className="w-16 h-16 rounded-xl flex items-center justify-center"
                  style={{ background: "rgba(255,255,255,0.3)" }}
                >
                  <div className="grid grid-cols-3 gap-0.5 w-10 h-10">
                    {qrGridCells.map((cell) => (
                      <div
                        key={cell.key}
                        className="rounded-sm"
                        style={{
                          background: cell.bright
                            ? "rgba(255,255,255,0.9)"
                            : "rgba(255,255,255,0.3)",
                        }}
                      />
                    ))}
                  </div>
                </div>
                <div className="text-white/70 text-xs">
                  Scan to unlock tools
                </div>
              </div>
              {/* Shine */}
              <div
                className="absolute top-3 right-3 w-20 h-20 rounded-full"
                style={{
                  background: "rgba(255,255,255,0.2)",
                  filter: "blur(12px)",
                }}
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2
              className="text-3xl sm:text-4xl font-bold mb-3"
              style={{ color: "#1F1B24" }}
            >
              Benefits for <span style={{ color: "#A78BFA" }}>Students</span>
            </h2>
            <p className="text-brand-muted max-w-xl mx-auto">
              Everything you need to make studying more organized, beautiful,
              and enjoyable.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {benefits.map((b, i) => (
              <motion.div
                key={b.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="p-5 rounded-2xl border text-center hover:shadow-brand transition-shadow duration-300"
                style={{ background: "#FFF7FB", borderColor: "#E9E3F3" }}
              >
                <div className="text-3xl mb-3">{b.icon}</div>
                <h3
                  className="font-semibold text-sm mb-2"
                  style={{ color: "#1F1B24" }}
                >
                  {b.title}
                </h3>
                <p className="text-xs text-brand-muted leading-relaxed">
                  {b.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Product Highlights */}
      <section
        className="py-20 px-4 sm:px-6 lg:px-8"
        style={{ background: "#f9f4ff" }}
      >
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2
              className="text-3xl sm:text-4xl font-bold mb-3"
              style={{ color: "#1F1B24" }}
            >
              Product <span style={{ color: "#A78BFA" }}>Highlights</span>
            </h2>
          </motion.div>

          <div className="space-y-12">
            {productHighlights.map((cat, ci) => (
              <div key={cat.category}>
                <div className="flex items-center gap-3 mb-6">
                  <span className="text-2xl">{cat.emoji}</span>
                  <div>
                    <h3
                      className="text-xl font-bold"
                      style={{ color: "#1F1B24" }}
                    >
                      {cat.category}
                    </h3>
                    <p className="text-sm text-brand-muted">{cat.desc}</p>
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {cat.items.map((item, ii) => (
                    <motion.div
                      key={item.name}
                      initial={{ opacity: 0, x: ci % 2 === 0 ? -20 : 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: ii * 0.15 }}
                      className="p-4 rounded-2xl border flex gap-4 items-center hover:shadow-brand transition-shadow duration-300"
                      style={{ background: "white", borderColor: "#E9E3F3" }}
                    >
                      <div
                        className="w-16 h-20 rounded-xl flex-shrink-0"
                        style={{ background: item.gradient }}
                      />
                      <div>
                        <div
                          className="font-semibold text-sm"
                          style={{ color: "#1F1B24" }}
                        >
                          {item.name}
                        </div>
                        <div className="text-xs text-brand-muted mt-1">
                          {item.price}
                        </div>
                        <Link
                          to="/pre-order"
                          className="mt-2 inline-block px-3 py-1 rounded-pill text-xs font-semibold text-white transition-opacity hover:opacity-80"
                          style={{ background: "#A78BFA" }}
                          data-ocid="product.primary_button"
                        >
                          Preorder
                        </Link>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link
              to="/products"
              className="inline-block px-6 py-3 rounded-pill font-semibold text-sm border-2 transition-all duration-200 hover:bg-accent"
              style={{ borderColor: "#A78BFA", color: "#A78BFA" }}
              data-ocid="products.link"
            >
              View All Products →
            </Link>
          </div>
        </div>
      </section>

      {/* How It Works Preview */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2
              className="text-3xl sm:text-4xl font-bold mb-3"
              style={{ color: "#1F1B24" }}
            >
              How It <span style={{ color: "#A78BFA" }}>Works</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((step, i) => (
              <motion.div
                key={step.n}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.12 }}
                className="text-center"
              >
                <div
                  className="w-14 h-14 rounded-full flex items-center justify-center text-white text-xl font-bold mx-auto mb-4 shadow-brand"
                  style={{ background: "#A78BFA" }}
                >
                  {step.n}
                </div>
                <p className="text-sm font-medium" style={{ color: "#1F1B24" }}>
                  {step.label}
                </p>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link
              to="/how-it-works"
              className="inline-block px-6 py-3 rounded-pill font-semibold text-sm border-2 transition-all duration-200 hover:bg-accent"
              style={{ borderColor: "#A78BFA", color: "#A78BFA" }}
              data-ocid="howitworks.link"
            >
              Learn More →
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section
        className="py-20 px-4 sm:px-6 lg:px-8"
        style={{ background: "#f9f4ff" }}
      >
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2
              className="text-3xl sm:text-4xl font-bold mb-3"
              style={{ color: "#1F1B24" }}
            >
              What Students <span style={{ color: "#A78BFA" }}>Say</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                className="p-6 rounded-2xl border"
                style={{ background: t.color, borderColor: "#E9E3F3" }}
              >
                <div className="text-3xl mb-3" style={{ color: "#A78BFA" }}>
                  &ldquo;
                </div>
                <p
                  className="text-sm leading-relaxed mb-4"
                  style={{ color: "#1F1B24" }}
                >
                  {t.quote}
                </p>
                <div>
                  <div
                    className="font-semibold text-sm"
                    style={{ color: "#1F1B24" }}
                  >
                    {t.name}
                  </div>
                  <div className="text-xs text-brand-muted">{t.role}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2
              className="text-3xl sm:text-4xl font-bold mb-3"
              style={{ color: "#1F1B24" }}
            >
              Frequently Asked{" "}
              <span style={{ color: "#A78BFA" }}>Questions</span>
            </h2>
          </motion.div>

          <Accordion
            type="single"
            collapsible
            value={openFaq}
            onValueChange={setOpenFaq}
          >
            {faqs.map((faq, i) => (
              <AccordionItem
                key={faq.id}
                value={faq.id}
                className="mb-3 rounded-2xl border overflow-hidden px-2"
                style={{ borderColor: "#E9E3F3", background: "white" }}
                data-ocid={`faq.item.${i + 1}`}
              >
                <AccordionTrigger
                  className="text-sm font-semibold text-left py-4 hover:no-underline"
                  style={{ color: "#1F1B24" }}
                >
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-sm text-brand-muted pb-4 leading-relaxed">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="p-10 rounded-3xl shadow-brand-lg"
            style={{
              background:
                "linear-gradient(135deg, #c4b5fd 0%, #a78bfa 60%, #FFB7A6 100%)",
            }}
          >
            <div className="text-5xl mb-4">📓</div>
            <h2 className="text-3xl font-bold text-white mb-3">
              Ready to get your LiLLiY?
            </h2>
            <p className="text-white/80 mb-6">
              Join students who study in style. Pre-order your notebook today.
            </p>
            <Link
              to="/pre-order"
              className="inline-block px-8 py-3 rounded-pill font-bold text-sm transition-all duration-200 hover:opacity-90"
              style={{ background: "white", color: "#7c3aed" }}
              data-ocid="cta.primary_button"
            >
              Preorder Now →
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
