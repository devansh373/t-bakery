"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-32 pb-12">
      <div className="container mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="inline-block px-4 py-1 rounded-full bg-bakery-accent/20 text-bakery-gold text-sm font-semibold mb-6">
            EST. 1994 • HANDCRAFTED DAILY
          </span>
          <h1 className="text-4xl sm:text-6xl md:text-8xl font-serif font-bold leading-tight mb-6">
            Art of <br />
            <span className="text-gradient">Slow Baking</span>
          </h1>
          <p className="text-lg text-bakery-brown/80 max-w-lg mb-8 leading-relaxed">
            Experience the magic of traditional sourdough and artisanal
            pastries. We use only organic flour, natural leaven, and a lot of
            patience to bring you the perfect crust and crumb.
          </p>
          <div className="flex flex-wrap gap-4">
            <button className="px-8 py-4 bg-bakery-brown text-bakery-white rounded-full font-semibold hover:bg-bakery-gold transition-all transform hover:scale-105 shadow-lg">
              Order Online
            </button>
            <button className="px-8 py-4 border-2 border-bakery-brown text-bakery-brown rounded-full font-semibold hover:bg-bakery-brown hover:text-white transition-all">
              View Menu
            </button>
          </div>

          <div className="mt-12 flex items-center gap-6 md:gap-8 overflow-x-auto pb-4 no-scrollbar">
            <div className="shrink-0">
              <p className="text-2xl md:text-3xl font-serif font-bold text-bakery-gold">
                24h
              </p>
              <p className="text-[10px] md:text-xs uppercase tracking-widest font-medium opacity-60">
                Fermentation
              </p>
            </div>
            <div className="w-px h-10 bg-bakery-brown/20 shrink-0" />
            <div className="shrink-0">
              <p className="text-2xl md:text-3xl font-serif font-bold text-bakery-gold">
                100%
              </p>
              <p className="text-[10px] md:text-xs uppercase tracking-widest font-medium opacity-60">
                Organic
              </p>
            </div>
            <div className="w-px h-10 bg-bakery-brown/20 shrink-0" />
            <div className="shrink-0">
              <p className="text-2xl md:text-3xl font-serif font-bold text-bakery-gold">
                Local
              </p>
              <p className="text-[10px] md:text-xs uppercase tracking-widest font-medium opacity-60">
                Sourced
              </p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative aspect-square"
        >
          <div className="absolute inset-0 bg-bakery-gold/10 rounded-full blur-3xl" />
          <div className="relative z-10 w-full h-full rounded-3xl overflow-hidden shadow-2xl border-8 border-white">
            <Image
              src="/hero-bread.png"
              alt="Freshly baked artisan bread"
              fill
              className="object-cover"
              priority
            />
          </div>
          <motion.div
            animate={{ y: [0, -20, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-10 -right-10 w-32 h-32 bg-bakery-accent/30 rounded-full blur-2xl"
          />
          <motion.div
            animate={{ y: [0, 20, 0] }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 1,
            }}
            className="absolute -bottom-10 -left-10 w-40 h-40 bg-bakery-gold/20 rounded-full blur-2xl"
          />
        </motion.div>
      </div>
    </section>
  );
}
