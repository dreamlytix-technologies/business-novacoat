import { Suspense } from "react";
import { Outlet } from "react-router-dom";
import Navbar from "./Navbar.jsx";
import Footer from "./Footer.jsx";
import ScrollToTop from "./ScrollToTop.jsx";

// Shown for the split second a lazily-loaded page chunk is downloading.
// Navbar and footer stay put; the page area keeps its height so nothing jumps.
function PageFallback() {
  return <div className="min-h-screen" aria-busy="true" />;
}

export default function Layout() {
  return (
    <div className="grain min-h-screen bg-ink-950 text-bone-100 antialiased">
      <ScrollToTop />
      <Navbar />
      <main className="relative">
        <Suspense fallback={<PageFallback />}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
