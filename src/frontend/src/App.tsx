import { Toaster } from "@/components/ui/sonner";
import {
  Link,
  Outlet,
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Home from "./pages/Home";
import HowItWorks from "./pages/HowItWorks";
import PreOrder from "./pages/PreOrder";
import Products from "./pages/Products";

function Layout() {
  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ background: "#FFF7FB" }}
    >
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <Toaster />
    </div>
  );
}

function NotFound() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
      <div className="text-7xl mb-4">📒</div>
      <h1 className="text-3xl font-bold text-brand-text mb-2">
        Page Not Found
      </h1>
      <p className="text-brand-muted mb-6">
        Looks like this page wandered off. Let&apos;s get you back.
      </p>
      <Link
        to="/"
        className="px-6 py-3 rounded-pill font-semibold text-white transition-all duration-200 hover:opacity-90"
        style={{ background: "#A78BFA" }}
      >
        Back to Home
      </Link>
    </div>
  );
}

const rootRoute = createRootRoute({ component: Layout });

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: Home,
});
const aboutRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/about",
  component: About,
});
const productsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/products",
  component: Products,
});
const howItWorksRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/how-it-works",
  component: HowItWorks,
});
const preOrderRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/pre-order",
  component: PreOrder,
});
const contactRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/contact",
  component: Contact,
});
const notFoundRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "*",
  component: NotFound,
});

const routeTree = rootRoute.addChildren([
  indexRoute,
  aboutRoute,
  productsRoute,
  howItWorksRoute,
  preOrderRoute,
  contactRoute,
  notFoundRoute,
]);

const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return <RouterProvider router={router} />;
}
