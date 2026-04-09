import { motion } from "motion/react";

const values = [
  {
    emoji: "🎨",
    title: "Aesthetic First",
    desc: "Every design is crafted with care, blending color, pattern, and personality.",
    color: "#e9d8fd",
  },
  {
    emoji: "📚",
    title: "Built for Students",
    desc: "Long-size format, quality paper, and layouts designed for real academic life.",
    color: "#d1fae5",
  },
  {
    emoji: "🌍",
    title: "Printed Locally",
    desc: "Every notebook is printed on demand, reducing waste and supporting local production.",
    color: "#fce7f3",
  },
];

export default function About() {
  return (
    <div className="overflow-x-hidden">
      {/* Hero Banner */}
      <section
        className="relative py-24 px-4 sm:px-6 lg:px-8 text-center overflow-hidden"
        style={{
          background:
            "linear-gradient(135deg, #f3e8ff 0%, #e9d8fd 50%, #fce7f3 100%)",
        }}
      >
        <div
          className="blob"
          style={{
            width: 350,
            height: 350,
            background: "#A78BFA",
            top: "-100px",
            right: "-80px",
          }}
        />
        <div
          className="blob"
          style={{
            width: 250,
            height: 250,
            background: "#7BE3C1",
            bottom: "-60px",
            left: "-50px",
          }}
        />
        <div className="relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div
              className="text-4xl font-extrabold mb-2"
              style={{ color: "#A78BFA" }}
            >
              LiLLiY
            </div>
            <h1
              className="text-4xl sm:text-5xl font-extrabold mb-4"
              style={{ color: "#1F1B24" }}
            >
              About Us
            </h1>
            <p className="text-lg text-brand-muted max-w-xl mx-auto">
              We believe your notebook should inspire you every time you open
              it.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Brand Story */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div
                className="inline-block px-3 py-1 rounded-pill text-xs font-semibold mb-4"
                style={{ background: "#e9d8fd", color: "#7c3aed" }}
              >
                Our Story
              </div>
              <h2
                className="text-3xl font-bold mb-4"
                style={{ color: "#1F1B24" }}
              >
                Born from a student&apos;s struggle
              </h2>
              <p className="text-brand-muted leading-relaxed mb-4">
                LiLLiY was created by a student who understood the struggle —
                most creative notebooks are too small for real academic use,
                while college-ruled notebooks are too plain to inspire.
              </p>
              <p className="text-brand-muted leading-relaxed">
                LiLLiY was born to bridge that gap: beautifully designed,
                long-size notebooks that combine creativity with practicality.
                Because why settle for boring when you can study in style?
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex justify-center"
            >
              <div
                className="relative w-64 h-80 rounded-3xl shadow-brand-lg"
                style={{
                  background:
                    "linear-gradient(145deg, #c4b5fd, #a78bfa, #FFB7A6)",
                }}
              >
                <div
                  className="absolute inset-4 rounded-2xl flex flex-col items-center justify-center gap-3"
                  style={{ background: "rgba(255,255,255,0.2)" }}
                >
                  <div className="text-5xl">📓</div>
                  <div className="text-white font-bold text-lg">LiLLiY</div>
                  <div className="text-white/70 text-xs text-center px-4">
                    Designed for students who refuse to be boring
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission */}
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
            <div
              className="inline-block px-3 py-1 rounded-pill text-xs font-semibold mb-4"
              style={{ background: "#d1fae5", color: "#059669" }}
            >
              Our Mission
            </div>
            <h2
              className="text-3xl font-bold mb-4"
              style={{ color: "#1F1B24" }}
            >
              Making every study session{" "}
              <span style={{ color: "#A78BFA" }}>a little more beautiful</span>
            </h2>
            <p className="text-lg text-brand-muted leading-relaxed">
              To make everyday note-taking a more beautiful, organized, and
              joyful experience for students everywhere.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold" style={{ color: "#1F1B24" }}>
              Our <span style={{ color: "#A78BFA" }}>Values</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {values.map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                className="p-6 rounded-2xl border text-center hover:shadow-brand transition-shadow duration-300"
                style={{ background: v.color, borderColor: "#E9E3F3" }}
              >
                <div className="text-4xl mb-3">{v.emoji}</div>
                <h3
                  className="font-bold text-base mb-2"
                  style={{ color: "#1F1B24" }}
                >
                  {v.title}
                </h3>
                <p className="text-sm text-brand-muted leading-relaxed">
                  {v.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Closing Message */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="p-10 rounded-3xl shadow-brand"
            style={{ background: "linear-gradient(135deg, #e9d8fd, #fce7f3)" }}
          >
            <div className="text-4xl mb-4">💜</div>
            <p className="text-lg font-medium" style={{ color: "#1F1B24" }}>
              We believe your notebook should inspire you every time you open
              it. Welcome to LiLLiY.
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
