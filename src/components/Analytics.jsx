import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { Analytics as VercelAnalytics } from "@vercel/analytics/react";
import { initGA, trackPageView } from "../lib/analytics.js";

// Initializes Google Analytics once and records a page_view on every route
// change, and mounts Vercel Web Analytics. Must render inside <BrowserRouter>.
export default function Analytics() {
  const { pathname, search } = useLocation();

  useEffect(() => {
    initGA();
  }, []);

  useEffect(() => {
    trackPageView(pathname + search);
  }, [pathname, search]);

  return <VercelAnalytics />;
}
