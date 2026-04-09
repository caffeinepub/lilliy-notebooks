import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { CheckCircle2, Loader2, Mail, MessageCircle } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { useActor } from "../hooks/useActor";

export default function Contact() {
  const { actor } = useActor();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!actor) return;
    setLoading(true);
    setError("");
    try {
      const result = await actor.submitContact(name, email, message);
      if (result.__kind__ === "success") {
        setSuccess(true);
        setName("");
        setEmail("");
        setMessage("");
      } else {
        setError(result.error || "Something went wrong. Please try again.");
      }
    } catch {
      setError("Failed to send message. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="overflow-x-hidden">
      {/* Hero */}
      <section
        className="relative py-20 px-4 sm:px-6 lg:px-8 text-center overflow-hidden"
        style={{ background: "linear-gradient(135deg, #f3e8ff, #d1fae5)" }}
      >
        <div
          className="blob"
          style={{
            width: 280,
            height: 280,
            background: "#7BE3C1",
            top: "-60px",
            right: "5%",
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
            Get in <span style={{ color: "#A78BFA" }}>Touch</span>
          </h1>
          <p className="text-brand-muted max-w-xl mx-auto">
            Have a question or just want to say hi? We&apos;d love to hear from
            you.
          </p>
        </motion.div>
      </section>

      {/* Form + Info */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2
              className="text-2xl font-bold mb-4"
              style={{ color: "#1F1B24" }}
            >
              We&apos;re friendly, really!
            </h2>
            <p className="text-brand-muted leading-relaxed mb-8">
              Whether you have a question about pre-orders, notebooks, or just
              want to share your LiLLiY story — we&apos;re here for it.
            </p>

            <div className="space-y-5">
              <div
                className="flex items-center gap-4 p-4 rounded-2xl border"
                style={{ background: "#e9d8fd", borderColor: "#E9E3F3" }}
              >
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
                  style={{ background: "#A78BFA" }}
                >
                  <Mail size={18} className="text-white" />
                </div>
                <div>
                  <div
                    className="font-semibold text-sm"
                    style={{ color: "#1F1B24" }}
                  >
                    Email Us
                  </div>
                  <div className="text-xs text-brand-muted">
                    hello@lilliynotebooks.com
                  </div>
                </div>
              </div>

              <div
                className="flex items-center gap-4 p-4 rounded-2xl border"
                style={{ background: "#d1fae5", borderColor: "#E9E3F3" }}
              >
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
                  style={{ background: "#7BE3C1" }}
                >
                  <MessageCircle size={18} className="text-white" />
                </div>
                <div>
                  <div
                    className="font-semibold text-sm"
                    style={{ color: "#1F1B24" }}
                  >
                    Response Time
                  </div>
                  <div className="text-xs text-brand-muted">
                    We reply within 48 hours
                  </div>
                </div>
              </div>
            </div>

            <div
              className="mt-8 p-6 rounded-2xl"
              style={{
                background: "linear-gradient(135deg, #fce7f3, #e9d8fd)",
              }}
            >
              <div className="text-3xl mb-2">💜</div>
              <p className="text-sm font-medium" style={{ color: "#1F1B24" }}>
                LiLLiY is a student-made brand. Your support and messages mean
                the world to us!
              </p>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            {success ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4 }}
                className="p-8 rounded-3xl text-center shadow-brand"
                style={{ background: "#d1fae5" }}
                data-ocid="contact.success_state"
              >
                <CheckCircle2
                  className="w-14 h-14 mx-auto mb-4"
                  style={{ color: "#059669" }}
                />
                <h3
                  className="text-xl font-bold mb-2"
                  style={{ color: "#065f46" }}
                >
                  Message Sent! 🎉
                </h3>
                <p className="text-sm" style={{ color: "#047857" }}>
                  Thanks for reaching out! We&apos;ll get back to you within 48
                  hours.
                </p>
              </motion.div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="p-8 rounded-3xl border space-y-5 shadow-brand"
                style={{ background: "white", borderColor: "#E9E3F3" }}
                data-ocid="contact.modal"
              >
                <div className="space-y-1.5">
                  <Label
                    htmlFor="contact-name"
                    className="text-sm font-medium"
                    style={{ color: "#1F1B24" }}
                  >
                    Name
                  </Label>
                  <Input
                    id="contact-name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    required
                    className="rounded-xl"
                    data-ocid="contact.input"
                  />
                </div>

                <div className="space-y-1.5">
                  <Label
                    htmlFor="contact-email"
                    className="text-sm font-medium"
                    style={{ color: "#1F1B24" }}
                  >
                    Email
                  </Label>
                  <Input
                    id="contact-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@email.com"
                    required
                    className="rounded-xl"
                    data-ocid="contact.input"
                  />
                </div>

                <div className="space-y-1.5">
                  <Label
                    htmlFor="contact-message"
                    className="text-sm font-medium"
                    style={{ color: "#1F1B24" }}
                  >
                    Message
                  </Label>
                  <Textarea
                    id="contact-message"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="What's on your mind?"
                    rows={5}
                    required
                    className="rounded-xl resize-none"
                    data-ocid="contact.textarea"
                  />
                </div>

                {error && (
                  <p
                    className="text-sm text-red-500"
                    data-ocid="contact.error_state"
                  >
                    {error}
                  </p>
                )}

                <Button
                  type="submit"
                  disabled={loading}
                  className="w-full rounded-pill font-semibold text-white"
                  style={{ background: "#A78BFA", color: "white" }}
                  data-ocid="contact.submit_button"
                >
                  {loading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />{" "}
                      Sending...
                    </>
                  ) : (
                    "Send Message"
                  )}
                </Button>
              </form>
            )}
          </motion.div>
        </div>
      </section>
    </div>
  );
}
