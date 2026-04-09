import { Link, useRouter } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useState } from "react";

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/products", label: "Products" },
  { to: "/how-it-works", label: "How It Works" },
  { to: "/pre-order", label: "Pre-Order" },
  { to: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const router = useRouter();
  const currentPath = router.state.location.pathname;

  return (
    <header
      className="sticky top-0 z-50 w-full"
      style={{
        background: "rgba(255, 247, 251, 0.92)",
        backdropFilter: "blur(12px)",
        borderBottom: "1px solid #E9E3F3",
        boxShadow: "0 2px 16px rgba(40, 20, 60, 0.06)",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link
            to="/"
            className="text-2xl font-extrabold tracking-tight transition-opacity hover:opacity-80"
            style={{ color: "#A78BFA" }}
            data-ocid="nav.link"
          >
            LiLLiY
          </Link>

          {/* Desktop Nav */}
          <nav
            className="hidden md:flex items-center gap-1"
            aria-label="Main navigation"
          >
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  currentPath === link.to
                    ? "text-white"
                    : "text-brand-muted hover:text-brand-text hover:bg-accent"
                }`}
                style={
                  currentPath === link.to
                    ? { background: "#A78BFA", borderRadius: "999px" }
                    : {}
                }
                data-ocid="nav.link"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:block">
            <Link
              to="/pre-order"
              className="px-5 py-2 text-sm font-semibold text-white rounded-pill transition-all duration-200 hover:opacity-90 hover:shadow-brand"
              style={{ background: "#A78BFA" }}
              data-ocid="nav.primary_button"
            >
              Preorder Now
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            type="button"
            className="md:hidden p-2 rounded-lg text-brand-muted hover:text-brand-text hover:bg-accent transition-colors"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
            data-ocid="nav.toggle"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div
          className="md:hidden border-t"
          style={{
            background: "rgba(255,247,251,0.98)",
            borderColor: "#E9E3F3",
          }}
        >
          <nav className="max-w-7xl mx-auto px-4 py-3 flex flex-col gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200 ${
                  currentPath === link.to
                    ? "text-white"
                    : "text-brand-muted hover:text-brand-text hover:bg-accent"
                }`}
                style={currentPath === link.to ? { background: "#A78BFA" } : {}}
                onClick={() => setMenuOpen(false)}
                data-ocid="nav.link"
              >
                {link.label}
              </Link>
            ))}
            <Link
              to="/pre-order"
              className="mt-2 px-5 py-3 text-sm font-semibold text-white rounded-pill text-center transition-all duration-200 hover:opacity-90"
              style={{ background: "#A78BFA" }}
              onClick={() => setMenuOpen(false)}
              data-ocid="nav.primary_button"
            >
              Preorder Now
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
