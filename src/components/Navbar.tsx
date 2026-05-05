"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function Navbar() {
  return (
    <motion.nav 
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease:[0.16, 1, 0.3, 1] }}
      className="absolute top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-6 max-w-7xl mx-auto text-pearl"
    >
      <div className="flex items-center gap-2">
        <Link href="/" className="text-2xl font-bold tracking-wide font-display uppercase">
          Autograph
        </Link>
      </div>

      <div className="hidden md:flex items-center gap-8 font-medium text-sm tracking-wide">
        <Link href="/showroom" className="hover:text-nardo transition-colors">Inventory</Link>
        {/* Changed from "List a Vehicle" to a dealership-appropriate action */}
        <Link href="/trade" className="hover:text-nardo transition-colors">Trade & Sell to Us</Link>
        <Link href="/dealership" className="hover:text-nardo transition-colors">Our Dealership</Link>
      </div>

      <div>
        <button className="text-sm font-medium border border-pearl/30 px-6 py-2 rounded-full hover:bg-pearl hover:text-onyx transition-colors">
          Client Portal
        </button>
      </div>
    </motion.nav>
  );
}