import { Link } from "@tanstack/react-router";
import { motion } from "motion/react";

const steps = [
  {
    n: 1,
    icon: "📖",
    title: "Choose Your Notebook",
    desc: "Browse our collection of QR interactive and regular aesthetic notebooks. Find the one that matches your vibe.",
    color: "#e9d8fd",
    accent: "#A78BFA",
  },
  {
    n: 2,
    icon: "📋",
    title: "Place a Pre-Order",
    desc: "Fill out our simple pre-order form with your details and notebook preference. No payment upfront — we confirm before printing.",
    color: "#d1fae5",
    accent: "#059669",
  },
  {
    n: 3,
    icon: "🖨️",
    title: "We Print Locally Just for You",
    desc: "Once your order is confirmed, we print your notebook fresh at our local partner print shop. No mass production — every notebook is made to order.",
    color: "#fce7f3",
    accent: "#db2777",
  },
  {
    n: 4,
    icon: "📦",
    title: "We Ship It to Your Door",
    desc: "Your fresh notebook is carefully packaged and shipped directly to you. Expect delivery within 5–10 business days.",
    color: "#fef9c3",
    accent: "#b45309",
  },
  {
    n: 5,
    icon: "📱",
    title: "Scan QR to Unlock Digital Tools (Optional)",
    desc: "If you ordered a QR notebook, scan the inside QR code to unlock exclusive digital content: planners, study templates, games, and more.",
    color: "#e0f2fe",
    accent: "#0284c7",
  },
];

export default function HowItWorks() {
  return (
    <div className="overflow-x-hidden">
      {/* Hero */}
      <section
        className="relative py-20 px-4 sm:px-6 lg:px-8 text-center overflow-hidden"
        style={{ background: "linear-gradient(135deg, #f3e8ff, #e0f2fe)" }}
      >
        <div
          className="blob"
          style={{
            width: 300,
            height: 300,
            background: "#A78BFA",
            top: "-80px",
            left: "10%",
          }}
        />
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="relative z-10"
        >
          <h1
            className="text-4xl sm:text-5xl font-extrabold mb-4"
            style={{ color: "#1F1B24" }}
          >
            How It <span style={{ color: "#A78BFA" }}>Works</span>
          </h1>
          <p className="text-brand-muted max-w-xl mx-auto text-lg">
            From choosing to your doorstep — here&apos;s how LiLLiY works
          </p>
        </motion.div>
      </section>

      {/* Steps */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="relative">
            {/* Connector line */}
            <div
              className="absolute left-9 top-14 bottom-14 w-0.5 hidden md:block"
              style={{
                background: "linear-gradient(to bottom, #A78BFA, #7BE3C1)",
              }}
            />

            <div className="space-y-8">
              {steps.map((step, i) => (
                <motion.div
                  key={step.n}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="flex gap-6 items-start"
                  data-ocid={`steps.item.${i + 1}`}
                >
                  {/* Step circle */}
                  <div className="flex-shrink-0 relative z-10">
                    <div
                      className="w-16 h-16 rounded-full flex flex-col items-center justify-center shadow-brand text-lg font-extrabold"
                      style={{
                        background: step.color,
                        color: step.accent,
                        border: `2px solid ${step.accent}30`,
                      }}
                    >
                      <span>{step.icon}</span>
                    </div>
                    <div
                      className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold text-white"
                      style={{ background: step.accent }}
                    >
                      {step.n}
                    </div>
                  </div>

                  {/* Content */}
                  <div
                    className="flex-1 p-6 rounded-2xl border hover:shadow-brand transition-shadow duration-300"
                    style={{
                      background: step.color,
                      borderColor: `${step.accent}30`,
                    }}
                  >
                    <h3
                      className="font-bold text-lg mb-2"
                      style={{ color: "#1F1B24" }}
                    >
                      {step.title}
                    </h3>
                    <p className="text-sm text-brand-muted leading-relaxed">
                      {step.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ teaser */}
      <section
        className="py-16 px-4 sm:px-6 lg:px-8"
        style={{ background: "#f9f4ff" }}
      >
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2
              className="text-2xl font-bold mb-3"
              style={{ color: "#1F1B24" }}
            >
              Ready to get started?
            </h2>
            <p className="text-brand-muted mb-6">
              Pre-order your LiLLiY notebook today. Printed fresh, just for you.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <Link
                to="/pre-order"
                className="px-6 py-3 rounded-pill font-semibold text-sm text-white transition-all duration-200 hover:opacity-90"
                style={{ background: "#A78BFA" }}
                data-ocid="howitworks.primary_button"
              >
                Place a Pre-Order
              </Link>
              <Link
                to="/products"
                className="px-6 py-3 rounded-pill font-semibold text-sm border-2 transition-all duration-200 hover:bg-accent"
                style={{ borderColor: "#A78BFA", color: "#A78BFA" }}
                data-ocid="howitworks.secondary_button"
              >
                Browse Notebooks
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
