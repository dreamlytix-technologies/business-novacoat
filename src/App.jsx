import { lazy, useEffect, useRef } from "react";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import { Analytics } from "@vercel/analytics/react";
import Layout from "./components/Layout.jsx";
import Home from "./pages/Home.jsx";

// Home ships in the main bundle (it's the landing page); every other page is
// split into its own chunk and only downloaded when visited.
const About = lazy(() => import("./pages/About.jsx"));
const Services = lazy(() => import("./pages/Services.jsx"));
const ServiceDetail = lazy(() => import("./pages/ServiceDetail.jsx"));
const Pricing = lazy(() => import("./pages/Pricing.jsx"));
const Projects = lazy(() => import("./pages/Projects.jsx"));
const Commercial = lazy(() => import("./pages/Commercial.jsx"));
const Contact = lazy(() => import("./pages/Contact.jsx"));
const NotFound = lazy(() => import("./pages/NotFound.jsx"));

// Only accept a real GA4 ID (G-XXXXXXXX); anything else (blank, placeholder,
// typo) disables GA instead of injecting a bad value into a script URL.
const RAW_GA_ID = (import.meta.env.VITE_GA_MEASUREMENT_ID || "").trim();
const GA_MEASUREMENT_ID = /^G-[A-Z0-9]{4,20}$/.test(RAW_GA_ID) ? RAW_GA_ID : "";

// Loads Google Analytics (gtag.js) once and records a page_view on every route
// change. No-ops entirely when VITE_GA_MEASUREMENT_ID is unset. Must render
// inside <BrowserRouter> so it can read the current location.
function GoogleAnalytics() {
  const { pathname, search } = useLocation();
  const loaded = useRef(false);

  useEffect(() => {
    if (loaded.current || !GA_MEASUREMENT_ID) return;
    loaded.current = true;

    const script = document.createElement("script");
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;
    document.head.appendChild(script);

    window.dataLayer = window.dataLayer || [];
    function gtag() {
      window.dataLayer.push(arguments);
    }
    window.gtag = gtag;
    gtag("js", new Date());
    // Send page views manually on route change instead of automatically.
    gtag("config", GA_MEASUREMENT_ID, { send_page_view: false });
  }, []);

  useEffect(() => {
    if (!GA_MEASUREMENT_ID || !window.gtag) return;
    window.gtag("event", "page_view", {
      page_path: pathname + search,
      page_location: window.location.href,
      page_title: document.title,
    });
  }, [pathname, search]);

  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      {/* Vercel Web Analytics */}
      <Analytics />

      {/* Google Analytics (gtag.js) with SPA page-view tracking */}
      <GoogleAnalytics />

      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/services/:slug" element={<ServiceDetail />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/commercial" element={<Commercial />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
