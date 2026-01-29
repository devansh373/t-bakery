"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function About() {
  return (
    <section
      id="about"
      className="py-24 bg-bakery-brown text-bakery-white overflow-hidden"
    >
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative aspect-[4/5] rounded-[40px] overflow-hidden rotate-3 shadow-2xl">
              <Image
                src="https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=1200"
                alt="Baker at work"
                fill
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-10 -right-10 w-64 aspect-square rounded-[30px] overflow-hidden -rotate-6 border-8 border-bakery-brown shadow-2xl hidden lg:block">
              <Image
                src="https://images.unsplash.com/photo-1486427944299-d1955d23e34d?auto=format&fit=crop&q=80&w=800"
                alt="Fresh pastries"
                fill
                className="object-cover"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-bakery-accent font-semibold uppercase tracking-widest text-sm">
              Our Philosophy
            </span>
            <h2 className="text-3xl md:text-5xl font-serif font-bold mt-4 mb-8 leading-tight">
              Honest Ingredients, <br />
              Ancient Techniques
            </h2>
            <div className="space-y-6 text-bakery-white/80 text-lg leading-relaxed">
              <p>
                Our journey started with a simple starter, water, and flour. We
                believe that great bread isn&apos;t just made; it&apos;s
                cultivated over time and with immense care.
              </p>
              <p>
                Every loaf at Artisan Bakes undergoes a 24-hour slow
                fermentation process, allowing flavors to develop naturally and
                making our bread easier to digest and more nutritious.
              </p>
              <div className="pt-4 grid grid-cols-2 gap-8">
                <div>
                  <h4 className="font-serif text-2xl font-bold text-bakery-accent mb-2">
                    Sustainable
                  </h4>
                  <p className="text-sm">
                    We partner with local farmers for organic, heirloom grains.
                  </p>
                </div>
                <div>
                  <h4 className="font-serif text-2xl font-bold text-bakery-accent mb-2">
                    Artisan
                  </h4>
                  <p className="text-sm">
                    Hand-shaped and baked in our traditional stone deck oven.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
