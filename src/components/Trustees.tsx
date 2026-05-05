"use client";

import { motion } from "framer-motion";
import { ShieldCheck, Landmark, Building2, Briefcase } from "lucide-react";

export default function Trustees() {
  return (
    <section className="w-full bg-pearl border-y border-onyx/10 py-16 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <p className="text-center text-xs font-bold tracking-widest text-nardo uppercase mb-10">
          Our Corporate & Financial Partners
        </p>
        
        <div className="flex flex-wrap justify-center md:justify-between items-center gap-12 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
          
          {/* Partner 1 */}
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-3"
          >
            <Landmark className="w-6 h-6 text-onyx" />
            <span className="font-display font-semibold text-xl text-onyx tracking-tight">GT Private Wealth</span>
          </motion.div>

          {/* Partner 2 */}
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="flex items-center gap-3"
          >
            <ShieldCheck className="w-6 h-6 text-onyx" />
            <span className="font-display font-semibold text-xl text-onyx tracking-tight">Leadway Assurance</span>
          </motion.div>

          {/* Partner 3 */}
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="flex items-center gap-3"
          >
            <Building2 className="w-6 h-6 text-onyx" />
            <span className="font-display font-semibold text-xl text-onyx tracking-tight">Lagos Motor Club</span>
          </motion.div>

          {/* Partner 4 */}
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="flex items-center gap-3"
          >
            <Briefcase className="w-6 h-6 text-onyx" />
            <span className="font-display font-semibold text-xl text-onyx tracking-tight">FIRS Cleared</span>
          </motion.div>

        </div>
      </div>
    </section>
  );
}