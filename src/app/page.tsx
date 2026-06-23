"use client";

import React, { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Work from "@/components/Work";
import Services from "@/components/Services";
import WhyToji from "@/components/WhyToji";
import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const savedTheme = localStorage.getItem("toji-theme") as "dark" | "light";
    if (savedTheme) {
      setTheme(savedTheme);
      document.body.className = `theme-${savedTheme}`;
    } else {
      document.body.className = "theme-dark";
    }
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === "dark" ? "light" : "dark";
    setTheme(nextTheme);
    localStorage.setItem("toji-theme", nextTheme);
    document.body.className = `theme-${nextTheme}`;
  };

  // Prevent hydration mismatch by rendering a consistent layout until mounted
  return (
    <>
      <Navbar theme={mounted ? theme : "dark"} toggleTheme={toggleTheme} />
      <main id="main-content">
        <Hero />
        <Work />
        <Services />
        <WhyToji />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
