"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";

const testimonials = [
  {
    quote: "Acquiring the G63 through Autograph was a completely different experience. They handled the customs clearing and delivered it directly to my residence in Ikoyi. No delays, no stories.",
    author: "O. A.",
    title: "Energy Sector Executive"
  },
  {
    quote: "Their 100-point inspection is legitimate. I traded in my Range Rover for an S-Class, and the valuation was fair and transparent. Highly recommended for busy professionals.",
    author: "Chidi M.",
    title: "Investment Banking"
  },
  {
    quote: "Discretion and speed. I wired the funds on a Tuesday, and the LX 600 was in Abuja by Thursday with all paperwork and police tinted permits finalized.",
    author: "Alhaji S.",
    title: "Private Collector"
  }
];

export default function Testimonials() {
  return (
    <section className="w-full bg-onyx py-24 text-pearl">
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="mb-16 md:text-center">
          <h2 className="text-3xl md:text-4xl font-semibold font-display mb-4">
            Private Client Perspectives.
          </h2>
          <p className="text-nardo max-w-2xl mx-auto font-body">
            We measure our success entirely by the satisfaction and repeat business of our clientele.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((item, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="bg-white/5 border border-white/10 rounded-2xl p-8 hover:bg-white/10 transition-colors"
            >
              <Quote className="w-8 h-8 text-obsidian mb-6 opacity-80" />
              <p className="text-pearl/90 leading-relaxed font-body mb-8 min-h-[120px]">
                "{item.quote}"
              </p>
              <div className="border-t border-white/10 pt-6">
                <p className="font-display font-semibold text-lg">{item.author}</p>
                <p className="text-xs font-bold tracking-widest uppercase text-nardo mt-1">
                  {item.title}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}