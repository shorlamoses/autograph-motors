"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowLeft, Shield, Banknote, Clock } from "lucide-react";

export default function TradePage() {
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
            Back to Home
          </Link>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-6 pt-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          
          {/* Left Column: Copywriting & Value Proposition */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-12 pr-0 lg:pr-12"
          >
            <div>
              <h1 className="text-4xl md:text-5xl font-semibold font-display text-onyx mb-6">
                Direct Acquisition.
              </h1>
              <p className="text-lg text-nardo font-body">
                We are actively acquiring premium, low-mileage vehicles for our Victoria Island showroom. Skip the uncertainty of public buyers. Trade-in your current vehicle or sell to us directly.
              </p>
            </div>

            <div className="space-y-8">
              <div className="flex gap-4">
                <Banknote className="w-8 h-8 text-obsidian shrink-0" />
                <div>
                  <h3 className="text-xl font-semibold text-onyx mb-1 font-display">Immediate Capital</h3>
                  <p className="text-nardo text-sm leading-relaxed">
                    Once our technicians verify the vehicle's condition, payments are initiated via same-day bank transfer. No delays, no installments.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <Shield className="w-8 h-8 text-obsidian shrink-0" />
                <div>
                  <h3 className="text-xl font-semibold text-onyx mb-1 font-display">Discreet & Secure</h3>
                  <p className="text-nardo text-sm leading-relaxed">
                    Your privacy is absolute. We handle all paperwork, ownership transfers, and logistics directly with zero public exposure.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <Clock className="w-8 h-8 text-obsidian shrink-0" />
                <div>
                  <h3 className="text-xl font-semibold text-onyx mb-1 font-display">Part-Exchange</h3>
                  <p className="text-nardo text-sm leading-relaxed">
                    Upgrading? Apply the value of your current vehicle directly against any car in our curated portfolio.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: The Acquisition Form */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-white border border-onyx/10 rounded-2xl p-8 md:p-10 shadow-xl"
          >
            <h2 className="text-2xl font-semibold font-display text-onyx mb-8 border-b border-onyx/10 pb-4">
              Vehicle Details
            </h2>

            <form className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-xs font-bold tracking-widest uppercase text-nardo">Make</label>
                  <input 
                    type="text" 
                    placeholder="e.g. Lexus" 
                    className="w-full bg-pearl border border-onyx/10 rounded-xl px-4 py-3 text-onyx focus:outline-none focus:border-obsidian focus:ring-1 focus:ring-obsidian transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold tracking-widest uppercase text-nardo">Model</label>
                  <input 
                    type="text" 
                    placeholder="e.g. LX 570" 
                    className="w-full bg-pearl border border-onyx/10 rounded-xl px-4 py-3 text-onyx focus:outline-none focus:border-obsidian focus:ring-1 focus:ring-obsidian transition-all"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-xs font-bold tracking-widest uppercase text-nardo">Year</label>
                  <input 
                    type="number" 
                    placeholder="2021" 
                    className="w-full bg-pearl border border-onyx/10 rounded-xl px-4 py-3 text-onyx focus:outline-none focus:border-obsidian focus:ring-1 focus:ring-obsidian transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold tracking-widest uppercase text-nardo">Mileage</label>
                  <input 
                    type="text" 
                    placeholder="e.g. 15,000 miles" 
                    className="w-full bg-pearl border border-onyx/10 rounded-xl px-4 py-3 text-onyx focus:outline-none focus:border-obsidian focus:ring-1 focus:ring-obsidian transition-all"
                  />
                </div>
              </div>

              <div className="space-y-2 pt-4">
                <label className="text-xs font-bold tracking-widest uppercase text-nardo">Vehicle Identification Number (VIN)</label>
                <input 
                  type="text" 
                  placeholder="17-character VIN" 
                  className="w-full bg-pearl border border-onyx/10 rounded-xl px-4 py-3 text-onyx focus:outline-none focus:border-obsidian focus:ring-1 focus:ring-obsidian transition-all"
                />
              </div>

              <h2 className="text-2xl font-semibold font-display text-onyx mb-8 pt-6 border-b border-onyx/10 pb-4">
                Client Contact
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-xs font-bold tracking-widest uppercase text-nardo">Full Name</label>
                  <input 
                    type="text" 
                    className="w-full bg-pearl border border-onyx/10 rounded-xl px-4 py-3 text-onyx focus:outline-none focus:border-obsidian focus:ring-1 focus:ring-obsidian transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold tracking-widest uppercase text-nardo">Phone Number</label>
                  <input 
                    type="tel" 
                    className="w-full bg-pearl border border-onyx/10 rounded-xl px-4 py-3 text-onyx focus:outline-none focus:border-obsidian focus:ring-1 focus:ring-obsidian transition-all"
                  />
                </div>
              </div>

              <button 
                type="button"
                className="w-full bg-obsidian text-pearl py-4 rounded-xl font-medium tracking-wide hover:bg-red-900 transition-colors mt-6"
              >
                Submit for Valuation
              </button>
              
              <p className="text-xs text-nardo text-center mt-4">
                By submitting this request, you agree to our privacy policy. A procurement specialist will contact you within 24 hours.
              </p>
            </form>
          </motion.div>

        </div>
      </div>
    </main>
  );
}