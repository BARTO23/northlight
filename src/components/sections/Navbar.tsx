"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { List, X } from "@phosphor-icons/react";
import Button from "../ui/Button";

const navLinks = ["Work", "Services", "About", "Contact"];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 ${
        scrolled
          ? "bg-white/40 backdrop-blur-2xl backdrop-saturate-150 border-b border-white/30"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-[1400px] items-center justify-between px-6 py-4 md:px-8">
        <a href="/" className="text-lg font-semibold tracking-tight text-zinc-950">
          Northlight
        </a>

        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link}
              href="#"
              className="text-sm text-zinc-600 hover:text-zinc-950 transition-colors"
            >
              {link}
            </a>
          ))}
          <Button variant="primary" className="text-xs px-5 py-2.5">
            Get in Touch
          </Button>
        </nav>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="flex md:hidden text-zinc-950"
          aria-label="Toggle menu"
        >
          {menuOpen ? <X size={24} weight="light" /> : <List size={24} weight="light" />}
        </button>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden md:hidden bg-white/95 backdrop-blur-xl border-b border-zinc-200"
          >
            <div className="flex flex-col gap-4 px-6 py-6">
              {navLinks.map((link) => (
                <a
                  key={link}
                  href="#"
                  className="text-sm font-medium text-zinc-700 hover:text-zinc-950 transition-colors"
                  onClick={() => setMenuOpen(false)}
                >
                  {link}
                </a>
              ))}
              <Button variant="primary" className="mt-2 w-full justify-center">
                Get in Touch
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
