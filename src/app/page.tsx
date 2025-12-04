// app/page.js
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero'
import AIExpertise from '@/components/AIExpertise'
import WorkingProcess from '@/components/WorkingProcess'
import CaseStudies from '@/components/CaseStudies'
import Pricing from '@/components/Pricing'
import FAQ from '@/components/FAQ'
import Footer from '@/components/Footer'
import Hero_1 from "@/components/Hero_1";

export default function Home() {
  return (

    <main className="min-h-screen bg-neural-chrome antialiased font-sans selection:bg-brand-primary selection:text-white">
      <Navbar />
      <Hero />
      <AIExpertise />
      <WorkingProcess />
      <CaseStudies />
      <Pricing />
      <FAQ />
      <Footer />
    </main>
  );

}