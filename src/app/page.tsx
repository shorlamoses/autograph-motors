import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Showroom from "@/components/Showroom";
import Trustees from "@/components/Trustees";
import Testimonials from "@/components/Testimonials";

export default function Home() {
  return (
    <main className="min-h-screen bg-pearl">
      <Navbar />
      <Hero />
      <Showroom />
      <Trustees />
      <Testimonials />
    </main>
  );
}