import Link from "next/link";
import {
  Instagram,
  Facebook,
  Twitter,
  MapPin,
  Phone,
  Mail,
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-bakery-cream pt-24 pb-12 border-t border-bakery-brown/10">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <Link
              href="/"
              className="text-3xl font-serif font-bold tracking-tight text-bakery-brown"
            >
              ARTISAN<span className="text-bakery-gold">BAKES</span>
            </Link>
            <p className="text-bakery-brown/70 leading-relaxed">
              Bringing the ancient art of slow-fermented baking to your table.
              Fresh, organic, and made with love every single day.
            </p>
            <div className="flex gap-4">
              <a
                href="#"
                className="w-10 h-10 rounded-full border border-bakery-brown/20 flex items-center justify-center hover:bg-bakery-brown hover:text-white transition-all"
              >
                <Instagram size={18} />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full border border-bakery-brown/20 flex items-center justify-center hover:bg-bakery-brown hover:text-white transition-all"
              >
                <Facebook size={18} />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full border border-bakery-brown/20 flex items-center justify-center hover:bg-bakery-brown hover:text-white transition-all"
              >
                <Twitter size={18} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-serif text-xl font-bold mb-6">Quick Links</h4>
            <ul className="space-y-4 text-bakery-brown/70">
              <li>
                <Link
                  href="#products"
                  className="hover:text-bakery-gold transition-colors"
                >
                  Our Menu
                </Link>
              </li>
              <li>
                <Link
                  href="#about"
                  className="hover:text-bakery-gold transition-colors"
                >
                  Our Story
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="hover:text-bakery-gold transition-colors"
                >
                  Bakery Locations
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="hover:text-bakery-gold transition-colors"
                >
                  Wholesale
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="hover:text-bakery-gold transition-colors"
                >
                  Careers
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-xl font-bold mb-6">Contact Us</h4>
            <ul className="space-y-4 text-bakery-brown/70">
              <li className="flex gap-3">
                <MapPin size={20} className="text-bakery-gold shrink-0" />
                <span>
                  123 Baker St, Flour District, <br />
                  San Francisco, CA 94103
                </span>
              </li>
              <li className="flex gap-3">
                <Phone size={20} className="text-bakery-gold shrink-0" />
                <span>(555) 123-4567</span>
              </li>
              <li className="flex gap-3">
                <Mail size={20} className="text-bakery-gold shrink-0" />
                <span>hello@artisanbakes.com</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-xl font-bold mb-6">Opening Hours</h4>
            <ul className="space-y-4 text-bakery-brown/70">
              <li className="flex justify-between">
                <span>Mon - Fri</span>
                <span className="font-bold">6:30am - 4:00pm</span>
              </li>
              <li className="flex justify-between">
                <span>Saturday</span>
                <span className="font-bold">7:00am - 5:00pm</span>
              </li>
              <li className="flex justify-between">
                <span>Sunday</span>
                <span className="font-bold">7:00am - 2:00pm</span>
              </li>
            </ul>
            <div className="mt-8 p-4 bg-bakery-accent/10 rounded-2xl">
              <p className="text-xs font-semibold text-bakery-gold uppercase tracking-widest mb-1">
                Notice
              </p>
              <p className="text-sm">
                Early sell-outs common on weekends. Pre-order to guarantee your
                loaf!
              </p>
            </div>
          </div>
        </div>

        <div className="pt-12 border-t border-bakery-brown/10 flex flex-col md:flex-row justify-between items-center gap-6 text-sm text-bakery-brown/50">
          <p>© 2024 Artisan Bakes. All rights reserved.</p>
          <div className="flex gap-8">
            <Link
              href="#"
              className="hover:text-bakery-brown transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              href="#"
              className="hover:text-bakery-brown transition-colors"
            >
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
