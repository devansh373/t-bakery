"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Plus } from "lucide-react";

interface ProductProps {
  name: string;
  price: string;
  category: string;
  image: string;
  delay: number;
}

const ProductCard = ({ name, price, category, image, delay }: ProductProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      className="group relative bg-white rounded-3xl p-4 shadow-xl shadow-bakery-brown/5 hover:shadow-2xl hover:shadow-bakery-brown/10 transition-all border border-bakery-brown/5"
    >
      <div className="relative aspect-4/5 rounded-2xl overflow-hidden mb-4">
        <Image
          src={image}
          alt={name}
          fill
          className="object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute top-3 left-3 px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full text-[10px] font-bold uppercase tracking-wider text-bakery-brown">
          {category}
        </div>
      </div>

      <div className="flex justify-between items-end">
        <div>
          <h3 className="font-serif text-xl font-bold mb-1">{name}</h3>
          <p className="text-bakery-gold font-semibold">{price}</p>
        </div>
        <button className="bg-bakery-brown text-white p-3 rounded-2xl group-hover:bg-bakery-gold transition-colors shadow-lg shadow-bakery-brown/20">
          <Plus size={20} />
        </button>
      </div>
    </motion.div>
  );
};

const products = [
  {
    name: "Classic Sourdough",
    price: "$8.50",
    category: "Bread",
    image:
      "https://images.unsplash.com/photo-1585478259715-876acc5be8eb?auto=format&fit=crop&q=80&w=800",
  },
  {
    name: "Almond Croissant",
    price: "$4.75",
    category: "Pastry",
    image:
      "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&q=80&w=800",
  },
  {
    name: "Blueberry Bliss Tart",
    price: "$6.25",
    category: "Tart",
    image:
      "https://images.unsplash.com/photo-1519915028121-7d3463d20b13?auto=format&fit=crop&q=80&w=800",
  },
  {
    name: "Pain au Chocolat",
    price: "$4.50",
    category: "Pastry",
    image:
      "https://images.unsplash.com/photo-1549439602-43ebca2327af?auto=format&fit=crop&q=80&w=800",
  },
];

export default function FeaturedProducts() {
  return (
    <section id="products" className="py-24 bg-bakery-cream">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div>
            <motion.span
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="text-bakery-gold font-semibold uppercase tracking-widest text-sm"
            >
              Fresh From The Oven
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-5xl font-serif font-bold mt-2"
            >
              Weekly Specials
            </motion.h2>
          </div>
          <motion.button
            whileHover={{ x: 5 }}
            className="text-bakery-brown font-semibold flex items-center gap-2 border-b-2 border-bakery-gold pb-1"
          >
            Explore All Products
          </motion.button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product, index) => (
            <ProductCard key={product.name} {...product} delay={index * 0.1} />
          ))}
        </div>
      </div>
    </section>
  );
}
