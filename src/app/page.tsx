// app/page.js
import Navbar from '@/components/Navbar';
import AIExpertise from '@/components/AIExpertise'
import WorkingProcess from '@/components/WorkingProcess'
import CaseStudies from '@/components/CaseStudies'
import Pricing from '@/components/Pricing'
import FAQ from '@/components/FAQ'
import Footer from '@/components/Footer'
import Hero from "@/components/Hero";
import Test from "@/components/test";
import AsuXAI from "@/components/AsuXAI";

export default function Home() {
  return (

    <main className="min-h-screen bg-neural-chrome antialiased font-sans selection:bg-brand-primary selection:text-white">
      {/* <Navbar />
      {/* <Test /> */}
      {/* <Hero /> */}
      {/* <Hero /> */}
      {/* <AIExpertise /> */}
      {/* <WorkingProcess /> */}
      {/* <CaseStudies /> */}
      {/* <Pricing /> */}
      {/* <FAQ /> */}
      {/* <Footer />  */}
     
      <AsuXAI />
    </main>
  );

}