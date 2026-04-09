import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { CheckCircle2, Loader2 } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { useActor } from "../hooks/useActor";

const notebookOptions = [
  "Lavender Study Pro (QR)",
  "Mint Fresh Planner (QR)",
  "Peach Glow Journal (QR)",
  "Galaxy Notes (QR)",
  "Sunrise Organizer (QR)",
  "Cloud Nine",
  "Blossom",
  "Forest Walk",
  "Retro Waves",
  "Minimalist Black",
];

export default function PreOrder() {
  const { actor } = useActor();

  // Pre-order form
  const [orderName, setOrderName] = useState("");
  const [orderEmail, setOrderEmail] = useState("");
  const [orderNotebook, setOrderNotebook] = useState("");
  const [orderMessage, setOrderMessage] = useState("");
  const [orderLoading, setOrderLoading] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState(false);
  const [orderError, setOrderError] = useState("");

  // Waitlist form
  const [waitName, setWaitName] = useState("");
  const [waitEmail, setWaitEmail] = useState("");
  const [waitLoading, setWaitLoading] = useState(false);
  const [waitSuccess, setWaitSuccess] = useState(false);
  const [waitError, setWaitError] = useState("");

  async function handlePreOrder(e: React.FormEvent) {
    e.preventDefault();
    if (!actor) return;
    setOrderLoading(true);
    setOrderError("");
    try {
      const result = await actor.submitPreOrder(
        orderName,
        orderEmail,
        orderNotebook,
        orderMessage,
      );
      if (result.__kind__ === "success") {
        setOrderSuccess(true);
        setOrderName("");
        setOrderEmail("");
        setOrderNotebook("");
        setOrderMessage("");
      } else {
        setOrderError(
          result.error || "Something went wrong. Please try again.",
        );
      }
    } catch {
      setOrderError("Failed to submit. Please try again.");
    } finally {
      setOrderLoading(false);
    }
  }

  async function handleWaitlist(e: React.FormEvent) {
    e.preventDefault();
    if (!actor) return;
    setWaitLoading(true);
    setWaitError("");
    try {
      const result = await actor.joinWaitlist(waitName, waitEmail);
      if (result.__kind__ === "success") {
        setWaitSuccess(true);
        setWaitName("");
        setWaitEmail("");
      } else {
        setWaitError(result.error || "Something went wrong. Please try again.");
      }
    } catch {
      setWaitError("Failed to submit. Please try again.");
    } finally {
      setWaitLoading(false);
    }
  }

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
            Get Your <span style={{ color: "#A78BFA" }}>LiLLiY</span>
          </h1>
          <p className="text-brand-muted max-w-xl mx-auto">
            Pre-order your notebook or join the waitlist to be first in line for
            new launches.
          </p>
        </motion.div>
      </section>

      {/* Forms */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Pre-Order Form */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="p-8 rounded-3xl border shadow-brand"
            style={{ background: "white", borderColor: "#E9E3F3" }}
          >
            <div
              className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl mb-4"
              style={{ background: "#e9d8fd" }}
            >
              📓
            </div>
            <h2
              className="text-2xl font-bold mb-2"
              style={{ color: "#1F1B24" }}
            >
              Place Your Pre-Order
            </h2>
            <p className="text-sm text-brand-muted mb-6">
              Fill in your details and we&apos;ll confirm your order before
              printing.
            </p>

            {orderSuccess ? (
              <div
                className="p-5 rounded-2xl text-center"
                style={{ background: "#d1fae5" }}
                data-ocid="preorder.success_state"
              >
                <CheckCircle2
                  className="w-10 h-10 mx-auto mb-3"
                  style={{ color: "#059669" }}
                />
                <p className="font-semibold" style={{ color: "#065f46" }}>
                  Your pre-order has been submitted! We&apos;ll be in touch
                  soon.
                </p>
              </div>
            ) : (
              <form
                onSubmit={handlePreOrder}
                className="space-y-4"
                data-ocid="preorder.modal"
              >
                <div className="space-y-1.5">
                  <Label
                    htmlFor="order-name"
                    className="text-sm font-medium"
                    style={{ color: "#1F1B24" }}
                  >
                    Name
                  </Label>
                  <Input
                    id="order-name"
                    value={orderName}
                    onChange={(e) => setOrderName(e.target.value)}
                    placeholder="Your full name"
                    required
                    className="rounded-xl"
                    data-ocid="preorder.input"
                  />
                </div>

                <div className="space-y-1.5">
                  <Label
                    htmlFor="order-email"
                    className="text-sm font-medium"
                    style={{ color: "#1F1B24" }}
                  >
                    Email
                  </Label>
                  <Input
                    id="order-email"
                    type="email"
                    value={orderEmail}
                    onChange={(e) => setOrderEmail(e.target.value)}
                    placeholder="you@email.com"
                    required
                    className="rounded-xl"
                    data-ocid="preorder.input"
                  />
                </div>

                <div className="space-y-1.5">
                  <Label
                    className="text-sm font-medium"
                    style={{ color: "#1F1B24" }}
                  >
                    Notebook Interest
                  </Label>
                  <Select
                    value={orderNotebook}
                    onValueChange={setOrderNotebook}
                    required
                  >
                    <SelectTrigger
                      className="rounded-xl"
                      data-ocid="preorder.select"
                    >
                      <SelectValue placeholder="Choose a notebook" />
                    </SelectTrigger>
                    <SelectContent>
                      {notebookOptions.map((nb) => (
                        <SelectItem key={nb} value={nb}>
                          {nb}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-1.5">
                  <Label
                    htmlFor="order-message"
                    className="text-sm font-medium"
                    style={{ color: "#1F1B24" }}
                  >
                    Message (optional)
                  </Label>
                  <Textarea
                    id="order-message"
                    value={orderMessage}
                    onChange={(e) => setOrderMessage(e.target.value)}
                    placeholder="Any special requests or notes..."
                    rows={3}
                    className="rounded-xl resize-none"
                    data-ocid="preorder.textarea"
                  />
                </div>

                {orderError && (
                  <p
                    className="text-sm text-red-500"
                    data-ocid="preorder.error_state"
                  >
                    {orderError}
                  </p>
                )}

                <Button
                  type="submit"
                  disabled={orderLoading || !orderNotebook}
                  className="w-full rounded-pill font-semibold text-white"
                  style={{ background: "#A78BFA", color: "white" }}
                  data-ocid="preorder.submit_button"
                >
                  {orderLoading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />{" "}
                      Submitting...
                    </>
                  ) : (
                    "Submit Pre-Order"
                  )}
                </Button>
              </form>
            )}
          </motion.div>

          {/* Waitlist Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="p-8 rounded-3xl border shadow-brand"
            style={{
              background: "linear-gradient(135deg, #f9f4ff, #fce7f3)",
              borderColor: "#E9E3F3",
            }}
          >
            <div
              className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl mb-4"
              style={{ background: "#fce7f3" }}
            >
              🔔
            </div>
            <h2
              className="text-2xl font-bold mb-2"
              style={{ color: "#1F1B24" }}
            >
              Join the Waitlist
            </h2>
            <p className="text-sm text-brand-muted mb-6">
              Be the first to know when new notebooks drop.
            </p>

            {waitSuccess ? (
              <div
                className="p-5 rounded-2xl text-center"
                style={{ background: "#e9d8fd" }}
                data-ocid="waitlist.success_state"
              >
                <CheckCircle2
                  className="w-10 h-10 mx-auto mb-3"
                  style={{ color: "#7c3aed" }}
                />
                <p className="font-semibold" style={{ color: "#4c1d95" }}>
                  You&apos;re on the list! We&apos;ll notify you of new
                  launches.
                </p>
              </div>
            ) : (
              <form
                onSubmit={handleWaitlist}
                className="space-y-4"
                data-ocid="waitlist.modal"
              >
                <div className="space-y-1.5">
                  <Label
                    htmlFor="wait-name"
                    className="text-sm font-medium"
                    style={{ color: "#1F1B24" }}
                  >
                    Name
                  </Label>
                  <Input
                    id="wait-name"
                    value={waitName}
                    onChange={(e) => setWaitName(e.target.value)}
                    placeholder="Your name"
                    required
                    className="rounded-xl"
                    data-ocid="waitlist.input"
                  />
                </div>

                <div className="space-y-1.5">
                  <Label
                    htmlFor="wait-email"
                    className="text-sm font-medium"
                    style={{ color: "#1F1B24" }}
                  >
                    Email
                  </Label>
                  <Input
                    id="wait-email"
                    type="email"
                    value={waitEmail}
                    onChange={(e) => setWaitEmail(e.target.value)}
                    placeholder="you@email.com"
                    required
                    className="rounded-xl"
                    data-ocid="waitlist.input"
                  />
                </div>

                {waitError && (
                  <p
                    className="text-sm text-red-500"
                    data-ocid="waitlist.error_state"
                  >
                    {waitError}
                  </p>
                )}

                <Button
                  type="submit"
                  disabled={waitLoading}
                  className="w-full rounded-pill font-semibold"
                  style={{ background: "#FFB7A6", color: "#1F1B24" }}
                  data-ocid="waitlist.submit_button"
                >
                  {waitLoading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />{" "}
                      Joining...
                    </>
                  ) : (
                    "Join Waitlist"
                  )}
                </Button>
              </form>
            )}

            {/* Info blurb */}
            <div
              className="mt-6 p-4 rounded-2xl text-xs text-brand-muted leading-relaxed"
              style={{ background: "rgba(255,255,255,0.6)" }}
            >
              <strong className="block mb-1" style={{ color: "#1F1B24" }}>
                How pre-ordering works:
              </strong>
              Fill out the form → We confirm your order → Print locally → Ship
              to your door in 5–10 business days.
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
