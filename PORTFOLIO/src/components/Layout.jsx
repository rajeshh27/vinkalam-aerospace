import React, { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";
import Background3D from "./Background3D";
import CustomCursor from "./CustomCursor";

export default function Layout() {
  const { pathname } = useLocation();

  useEffect(() => {
    if (typeof window !== "undefined" && "scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  }, [pathname]);

  return (
    <div className="site-shell">
      <Background3D />
      <CustomCursor />
      <Navbar />
      <main className="site-main site-main-grow">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

