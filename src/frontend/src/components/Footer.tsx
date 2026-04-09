import { Link } from "@tanstack/react-router";
import { SiInstagram, SiTiktok, SiX } from "react-icons/si";

const quickLinks = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/products", label: "Products" },
  { to: "/how-it-works", label: "How It Works" },
  { to: "/pre-order", label: "Pre-Order" },
  { to: "/contact", label: "Contact" },
];

const socials = [
  {
    label: "Instagram",
    bg: "#FFB7A6",
    color: "#1F1B24",
    Icon: SiInstagram,
    href: "https://instagram.com",
  },
  {
    label: "TikTok",
    bg: "#7BE3C1",
    color: "#1F1B24",
    Icon: SiTiktok,
    href: "https://tiktok.com",
  },
  {
    label: "X / Twitter",
    bg: "#A78BFA",
    color: "white",
    Icon: SiX,
    href: "https://x.com",
  },
];

export default function Footer() {
  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined" ? window.location.hostname : "";

  return (
    <footer
      className="border-t mt-20"
      style={{
        background: "#FFF7FB",
        borderColor: "#E9E3F3",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Brand */}
          <div>
            <div
              className="text-2xl font-extrabold mb-2"
              style={{ color: "#A78BFA" }}
            >
              LiLLiY
            </div>
            <p className="text-sm text-brand-muted leading-relaxed max-w-xs">
              Notebooks that do more than just write. Beautiful long-size
              notebooks for students, creatives, and dreamers.
            </p>
            <div className="flex items-center gap-3 mt-5">
              {socials.map(({ label, bg, color, Icon, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-9 h-9 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-110"
                  style={{ background: bg, color }}
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-brand-text mb-4 text-sm uppercase tracking-wide">
              Quick Links
            </h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-sm text-brand-muted hover:text-brand-text transition-colors duration-200"
                    data-ocid="nav.link"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* CTA */}
          <div>
            <h4 className="font-semibold text-brand-text mb-4 text-sm uppercase tracking-wide">
              Get Your Notebook
            </h4>
            <p className="text-sm text-brand-muted mb-4">
              Pre-order your LiLLiY notebook today. Printed locally, made just
              for you.
            </p>
            <Link
              to="/pre-order"
              className="inline-block px-5 py-2.5 text-sm font-semibold text-white rounded-pill transition-all duration-200 hover:opacity-90"
              style={{ background: "#A78BFA" }}
              data-ocid="nav.primary_button"
            >
              Preorder Now →
            </Link>
          </div>
        </div>

        <div
          className="mt-10 pt-6 border-t flex flex-col md:flex-row items-center justify-between gap-2 text-xs text-brand-muted"
          style={{ borderColor: "#E9E3F3" }}
        >
          <span>© {year} LiLLiY Notebooks. All rights reserved.</span>
          <span>
            Built with love using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-brand-text transition-colors"
            >
              caffeine.ai
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
