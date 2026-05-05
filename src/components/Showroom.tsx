"use client";

import { motion, Variants } from "framer-motion";
import Link from "next/link";
import { inventory } from "@/data/inventory";

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export default function Showroom() {
  return (
    <section className="w-full max-w-7xl mx-auto px-6 py-24">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
        <div>
          <h2 className="text-3xl md:text-4xl font-semibold font-display text-onyx mb-3">
            Autograph Collection.
          </h2>
          <p className="text-nardo max-w-md font-body">
            Our private inventory. Every vehicle is physically held and maintained at our Victoria Island facility.
          </p>
        </div>
        <button className="text-sm font-medium border-b border-onyx text-onyx pb-1 hover:text-obsidian hover:border-obsidian transition-colors">
          View All Vehicles
        </button>
      </div>

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-100px" }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-x-12 gap-y-16"
      >
        {inventory.map((car) => (
          <motion.div key={car.id} variants={itemVariants}>
            <Link href={`/inventory/${car.id}`} className="group cursor-pointer block">
              
              <div className="relative aspect-4/3 w-full overflow-hidden rounded-xl mb-6 bg-onyx shadow-sm">
                <img 
                  src={car.image} 
                  alt={`${car.year} ${car.make} ${car.model}`}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 opacity-90 group-hover:opacity-100"
                />
                
                <div className="absolute top-4 left-4 bg-obsidian text-pearl px-3 py-1 text-[10px] font-bold tracking-widest uppercase rounded shadow-md">
                  {car.condition}
                </div>
              </div>

              <div className="flex flex-col gap-3">
                <div className="flex justify-between items-start gap-4">
                  <div>
                    <h3 className="text-2xl font-semibold font-display text-onyx group-hover:text-obsidian transition-colors">
                      {car.year} {car.make} {car.model}
                    </h3>
                    <p className="text-sm text-nardo mt-1 font-body font-medium">
                      {car.specs}
                    </p>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="block text-xl font-semibold text-onyx tracking-tight">
                      {car.price}
                    </span>
                  </div>
                </div>

                {/* The New Short Description */}
                <div className="pt-3 border-t border-onyx/10">
                  <p className="text-sm text-onyx/70 leading-relaxed font-body">
                    {car.shortDescription}
                  </p>
                </div>
              </div>

            </Link>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}