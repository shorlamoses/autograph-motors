"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, ShieldCheck, FileText } from "lucide-react";

export default function DealershipPage() {
  return (
    <main className="min-h-screen bg-pearl pb-24">
      
      {/* Dark Navbar */}
      <nav className="w-full bg-onyx text-pearl px-8 py-6">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Link href="/" className="text-2xl font-bold tracking-wide font-display uppercase">
            Autograph
          </Link>
          <Link href="/" className="flex items-center gap-2 text-sm hover:text-nardo transition-colors">
            <ArrowLeft className="w-4 h-4" />
            Back to Portfolio
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="w-full bg-onyx text-pearl py-24">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl"
          >
            <h1 className="text-4xl md:text-6xl font-semibold font-display mb-6">
              Certainty in an Uncertain Market.
            </h1>
            <p className="text-lg text-nardo font-body leading-relaxed">
              Autograph was established to solve a single problem in the Nigerian luxury automotive sector: a lack of absolute trust. We are a private brokerage and physical dealership, not a classifieds board.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Core Values Section */}
      <div className="max-w-7xl mx-auto px-6 pt-24">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="space-y-4"
          >
            <FileText className="w-10 h-10 text-obsidian" />
            <h3 className="text-2xl font-semibold font-display text-onyx">Customs & Duty Cleared</h3>
            <p className="text-nardo leading-relaxed text-sm">
              Every vehicle in our portfolio carries heavily documented proof of fully paid Nigerian Customs duty. We cross-check all chasses with federal databases before acquisition.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="space-y-4"
          >
            <CheckCircle2 className="w-10 h-10 text-obsidian" />
            <h3 className="text-2xl font-semibold font-display text-onyx">100-Point Inspection</h3>
            <p className="text-nardo leading-relaxed text-sm">
              We do not rely on third-party word of mouth. Our in-house master technicians physically inspect, scan, and test drive every vehicle before it is certified for our showroom.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="space-y-4"
          >
            <ShieldCheck className="w-10 h-10 text-obsidian" />
            <h3 className="text-2xl font-semibold font-display text-onyx">Private Acquisition</h3>
            <p className="text-nardo leading-relaxed text-sm">
              We own or hold exclusive brokerage rights to our inventory. You are buying directly from a registered corporate entity, ensuring immediate, legal transfer of ownership.
            </p>
          </motion.div>

        </div>
      </div>

    </main>
  );
}