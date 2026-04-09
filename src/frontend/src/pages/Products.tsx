import { Link } from "@tanstack/react-router";
import { motion } from "motion/react";

const qrProducts = [
  {
    name: "Lavender Study Pro",
    desc: "A soft lavender notebook with a built-in study planner QR.",
    price: "From $14",
    gradient: "linear-gradient(135deg, #c4b5fd, #a78bfa, #8b5cf6)",
  },
  {
    name: "Mint Fresh Planner",
    desc: "Mint-toned notebook linked to a weekly planner and habit tracker.",
    price: "From $13",
    gradient: "linear-gradient(135deg, #a7f3d0, #6ee7b7, #34d399)",
  },
  {
    name: "Peach Glow Journal",
    desc: "Warm peach notebook with QR access to creative journaling prompts.",
    price: "From $12",
    gradient: "linear-gradient(135deg, #fed7aa, #ffb7a6, #fb923c)",
  },
  {
    name: "Galaxy Notes",
    desc: "Deep pastel purple with QR links to productivity games and focus tools.",
    price: "From $15",
    gradient: "linear-gradient(135deg, #818cf8, #6366f1, #4f46e5)",
  },
  {
    name: "Sunrise Organizer",
    desc: "Soft yellow notebook with a QR-linked semester organizer.",
    price: "From $14",
    gradient: "linear-gradient(135deg, #fde68a, #fbbf24, #f59e0b)",
  },
];

const regularProducts = [
  {
    name: "Cloud Nine",
    desc: "Dreamy white and sky-blue pattern for clean, calm note-taking.",
    price: "From $10",
    gradient: "linear-gradient(135deg, #e0f2fe, #bae6fd, #7dd3fc)",
  },
  {
    name: "Blossom",
    desc: "Soft pink floral design for everyday writing and journaling.",
    price: "From $10",
    gradient: "linear-gradient(135deg, #fce7f3, #fbcfe8, #f9a8d4)",
  },
  {
    name: "Forest Walk",
    desc: "Earthy green tones for a grounded, natural aesthetic.",
    price: "From $11",
    gradient: "linear-gradient(135deg, #d1fae5, #a7f3d0, #6ee7b7)",
  },
  {
    name: "Retro Waves",
    desc: "Bold pastel retro pattern for the creative soul.",
    price: "From $11",
    gradient: "linear-gradient(135deg, #fde68a, #fca5a5, #c4b5fd)",
  },
  {
    name: "Minimalist Black",
    desc: "Clean, elegant matte black for a sleek academic look.",
    price: "From $12",
    gradient: "linear-gradient(135deg, #374151, #1f2937, #111827)",
  },
];

function ProductCard({
  product,
  index,
}: { product: (typeof qrProducts)[0]; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="rounded-2xl border overflow-hidden hover:shadow-brand-lg transition-all duration-300 group"
      style={{ background: "white", borderColor: "#E9E3F3" }}
      data-ocid={`product.card.${index + 1}`}
    >
      {/* Image placeholder */}
      <div
        className="h-40 w-full relative overflow-hidden"
        style={{ background: product.gradient }}
      >
        <div
          className="absolute inset-0 flex items-center justify-center"
          style={{ background: "rgba(255,255,255,0.1)" }}
        >
          <span className="text-5xl">📓</span>
        </div>
        <div
          className="absolute top-3 right-3 w-12 h-12 rounded-full"
          style={{ background: "rgba(255,255,255,0.25)", filter: "blur(8px)" }}
        />
      </div>

      <div className="p-5">
        <h3 className="font-bold text-base mb-1" style={{ color: "#1F1B24" }}>
          {product.name}
        </h3>
        <p className="text-xs text-brand-muted leading-relaxed mb-3">
          {product.desc}
        </p>
        <div className="flex items-center justify-between">
          <span className="font-semibold text-sm" style={{ color: "#A78BFA" }}>
            {product.price}
          </span>
          <Link
            to="/pre-order"
            className="px-4 py-1.5 rounded-pill text-xs font-semibold text-white transition-all duration-200 hover:opacity-90"
            style={{ background: "#A78BFA" }}
            data-ocid={`product.primary_button.${index + 1}`}
          >
            Preorder
          </Link>
        </div>
      </div>
    </motion.div>
  );
}

export default function Products() {
  return (
    <div className="overflow-x-hidden">
      {/* Hero */}
      <section
        className="relative py-20 px-4 sm:px-6 lg:px-8 text-center overflow-hidden"
        style={{ background: "linear-gradient(135deg, #f3e8ff, #fce7f3)" }}
      >
        <div
          className="blob"
          style={{
            width: 300,
            height: 300,
            background: "#A78BFA",
            top: "-80px",
            right: "-50px",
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
            Our <span style={{ color: "#A78BFA" }}>Notebooks</span>
          </h1>
          <p className="text-brand-muted max-w-xl mx-auto">
            Discover our full collection of beautifully designed notebooks for
            students and creatives.
          </p>
        </motion.div>
      </section>

      {/* QR Interactive Notebooks */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-8"
          >
            <div className="flex items-center gap-3 mb-2">
              <div
                className="w-8 h-8 rounded-full flex items-center justify-center text-sm"
                style={{ background: "#e9d8fd" }}
              >
                📱
              </div>
              <h2
                className="text-2xl sm:text-3xl font-bold"
                style={{ color: "#1F1B24" }}
              >
                QR Interactive Notebooks
              </h2>
            </div>
            <p className="text-brand-muted ml-11">
              Notebooks with QR codes that unlock exclusive digital content.
            </p>
          </motion.div>

          <div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5"
            data-ocid="qr-products.list"
          >
            {qrProducts.map((p, i) => (
              <ProductCard key={p.name} product={p} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Regular Aesthetic Notebooks */}
      <section
        className="py-16 px-4 sm:px-6 lg:px-8"
        style={{ background: "#f9f4ff" }}
      >
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-8"
          >
            <div className="flex items-center gap-3 mb-2">
              <div
                className="w-8 h-8 rounded-full flex items-center justify-center text-sm"
                style={{ background: "#fce7f3" }}
              >
                ✏️
              </div>
              <h2
                className="text-2xl sm:text-3xl font-bold"
                style={{ color: "#1F1B24" }}
              >
                Regular Aesthetic Notebooks
              </h2>
            </div>
            <p className="text-brand-muted ml-11">
              Beautifully designed notebooks focused on simplicity and everyday
              writing.
            </p>
          </motion.div>

          <div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5"
            data-ocid="regular-products.list"
          >
            {regularProducts.map((p, i) => (
              <ProductCard key={p.name} product={p} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2
              className="text-2xl font-bold mb-4"
              style={{ color: "#1F1B24" }}
            >
              Found your favourite? 🎉
            </h2>
            <p className="text-brand-muted mb-6">
              Pre-order your notebook today. Printed locally, shipped just for
              you.
            </p>
            <Link
              to="/pre-order"
              className="inline-block px-8 py-3 rounded-pill font-bold text-sm text-white transition-all duration-200 hover:opacity-90 hover:shadow-brand-lg"
              style={{ background: "#A78BFA" }}
              data-ocid="products.primary_button"
            >
              Place a Pre-Order →
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
