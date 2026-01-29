"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingCart, Menu, Search, X } from "lucide-react";
import Link from "next/link";

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks = [
    { title: "Products", href: "#products" },
    { title: "Our Story", href: "#about" },
    { title: "Contact", href: "#footer" },
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 bg-white shadow-lg mx-4 mt-4 rounded-2xl"
    >
      <div className="flex items-center gap-8">
        <Link
          href="/"
          className="text-2xl font-serif font-bold tracking-tight text-bakery-brown"
        >
          ARTISAN<span className="text-bakery-gold">BAKES</span>
        </Link>
        <div className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <Link
              key={link.title}
              href={link.href}
              className="text-sm font-medium hover:text-bakery-gold transition-colors"
            >
              {link.title}
            </Link>
          ))}
        </div>
      </div>

      <div className="flex items-center gap-4">
        <button className="p-2 hover:bg-bakery-accent/10 rounded-full transition-colors">
          <Search size={20} />
        </button>
        <button className="p-2 hover:bg-bakery-accent/10 rounded-full transition-colors relative">
          <ShoppingCart size={20} />
          <span className="absolute top-0 right-0 bg-bakery-gold text-white text-[10px] w-4 h-4 flex items-center justify-center rounded-full">
            2
          </span>
        </button>
        <button
          className="md:hidden p-2 hover:bg-bakery-accent/10 rounded-full transition-colors"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden absolute top-full left-0 right-0 mt-2 mx-4 bg-white rounded-2xl shadow-xl overflow-hidden border border-bakery-brown/5"
          >
            <div className="flex flex-col p-6 gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.title}
                  href={link.href}
                  className="text-lg font-medium hover:text-bakery-gold transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.title}
                </Link>
              ))}
              <div className="h-px bg-bakery-brown/10 my-2" />
              <button className="flex items-center gap-2 text-bakery-brown font-semibold">
                <Search size={20} /> Search
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
