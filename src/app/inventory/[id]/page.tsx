"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, Check, Calendar, Settings, ShieldCheck, Phone, Mail, Shield, ChevronRight } from "lucide-react";
import { inventory } from "@/data/inventory";

// Generic high-end interior stock shots for the gallery
const interiorShots =[
  "https://images.unsplash.com/photo-1609521263047-f8f205293f24?q=80&w=2070&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1550524455-8cb5d6e2baaa?q=80&w=2070&auto=format&fit=crop"
];

export default function VehicleDetailPage() {
  const params = useParams();
  
  // Find the exact car from our data file based on the URL ID
  const car = inventory.find((item) => item.id === params.id);

  // If the URL is wrong or the car sold, show a beautiful error state
  if (!car) {
    return (
      <main className="min-h-screen bg-pearl flex flex-col items-center justify-center">
        <h1 className="text-4xl font-display font-semibold text-onyx mb-4">Vehicle Unavailable</h1>
        <p className="text-nardo mb-8">This vehicle has either been sold or removed from our portfolio.</p>
        <Link href="/" className="bg-obsidian text-pearl px-8 py-3 rounded-xl font-medium">Return to Showroom</Link>
      </main>
    );
  }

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
            Back to Showroom
          </Link>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-6 pt-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          {/* Left Column: Gallery, Overview & Specs */}
          <div className="lg:col-span-2 space-y-16">
            
            {/* Header */}
            <div>
              <h1 className="text-4xl md:text-5xl font-semibold font-display text-onyx">
                {car.year} {car.make} {car.model}
              </h1>
              <p className="text-nardo mt-3 font-body text-lg font-medium">
                {car.specs} • {car.location}
              </p>
            </div>

            {/* Image Gallery */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-4"
            >
              {/* Main Exterior Image */}
              <div className="w-full aspect-video overflow-hidden rounded-2xl bg-onyx shadow-sm">
                <img src={car.image} alt="Exterior Hero" className="w-full h-full object-cover" />
              </div>
              
              {/* Dynamic Interior Images */}
              <div className="grid grid-cols-2 gap-4">
                <div className="aspect-4/3 overflow-hidden rounded-xl bg-onyx shadow-sm">
                  {/* Now pulling the first interior shot for this specific car */}
                  <img src={car.gallery[0]} alt="Interior Front" className="w-full h-full object-cover opacity-90 hover:opacity-100 transition-opacity" />
                </div>
                <div className="aspect-4/3 overflow-hidden rounded-xl bg-onyx shadow-sm">
                  {/* Now pulling the second detail shot for this specific car */}
                  <img src={car.gallery[1]} alt="Interior Detail" className="w-full h-full object-cover opacity-90 hover:opacity-100 transition-opacity" />
                </div>
              </div>
            </motion.div>

            {/* Extensive Description */}
            <div className="border-t border-onyx/10 pt-10">
              <h3 className="text-2xl font-display font-semibold text-onyx mb-6">Vehicle Overview</h3>
              <p className="text-onyx/80 leading-relaxed text-lg font-body">
                {car.longDescription}
              </p>
            </div>

            {/* Premium Features List */}
            <div className="border-t border-onyx/10 pt-10">
              <h3 className="text-2xl font-display font-semibold text-onyx mb-6">Notable Specifications</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-y-4 gap-x-8">
                {car.features.map((feature, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <Check className="w-5 h-5 text-obsidian shrink-0" />
                    <span className="text-onyx font-medium">{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Dealership Guarantees */}
            <div className="border-t border-onyx/10 pt-10">
              <h3 className="text-2xl font-display font-semibold text-onyx mb-6">The Autograph Standard</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="flex gap-4">
                  <ShieldCheck className="w-8 h-8 text-obsidian shrink-0" />
                  <div>
                    <h4 className="font-semibold text-onyx mb-1">Duty Verified</h4>
                    <p className="text-sm text-nardo leading-relaxed">Absolute legal clarity. Import duties and taxes have been fully cleared with Nigerian Customs.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <Settings className="w-8 h-8 text-obsidian shrink-0" />
                  <div>
                    <h4 className="font-semibold text-onyx mb-1">Mechanical Certification</h4>
                    <p className="text-sm text-nardo leading-relaxed">Scanned, tested, and physically approved by our master technicians prior to listing.</p>
                  </div>
                </div>
              </div>
            </div>

          </div>

          {/* Right Column: Sticky Pricing & Action Card */}
          <div className="lg:col-span-1">
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="sticky top-12 bg-white border border-onyx/10 rounded-2xl p-8 shadow-2xl"
            >
              <div className="mb-8">
                <p className="text-xs font-bold tracking-widest text-nardo uppercase mb-2">Acquisition Price</p>
                <h2 className="text-4xl font-semibold font-display text-onyx">{car.price}</h2>
                <p className="text-sm text-obsidian font-semibold mt-2 flex items-center gap-1">
                  <Shield className="w-4 h-4" /> {car.condition}
                </p>
              </div>

              <div className="space-y-4 mb-10">
                <div className="flex justify-between items-center py-3 border-b border-onyx/5">
                  <span className="text-nardo flex items-center gap-2"><Calendar className="w-4 h-4"/> Registration Year</span>
                  <span className="font-medium text-onyx">{car.year}</span>
                </div>
                <div className="flex justify-between items-center py-3 border-b border-onyx/5">
                  <span className="text-nardo flex items-center gap-2"><Settings className="w-4 h-4"/> Exact Mileage</span>
                  <span className="font-medium text-onyx">{car.specs.split('•')[1]?.trim()}</span>
                </div>
                <div className="flex justify-between items-center py-3 border-b border-onyx/5">
                  <span className="text-nardo flex items-center gap-2"><Check className="w-4 h-4"/> Availability</span>
                  <span className="font-medium text-green-700">In Showroom</span>
                </div>
              </div>

              {/* Heavy Call to Actions */}
              <div className="space-y-3">
                <button className="w-full bg-obsidian text-pearl py-4 rounded-xl font-medium tracking-wide hover:bg-red-900 transition-colors flex justify-center items-center gap-2 group">
                  Reserve Vehicle
                  <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
                <button className="w-full bg-onyx text-pearl py-4 rounded-xl font-medium tracking-wide hover:bg-black transition-colors flex justify-center items-center gap-2">
                  <Calendar className="w-5 h-5" />
                  Schedule Private Viewing
                </button>
                <button className="w-full bg-transparent border border-onyx/20 text-onyx py-4 rounded-xl font-medium tracking-wide hover:bg-onyx hover:text-pearl transition-colors flex justify-center items-center gap-2">
                  <Phone className="w-5 h-5" />
                  Speak to an Advisor
                </button>
              </div>

              <div className="mt-8 pt-6 border-t border-onyx/10">
                <p className="text-xs text-nardo text-center leading-relaxed">
                  Viewing strictly by appointment at our Victoria Island facility. Reservation requires a fully refundable deposit.
                </p>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </main>
  );
}