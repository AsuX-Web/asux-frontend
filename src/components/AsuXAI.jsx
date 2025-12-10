'use client';

import Navigation from './completed/Navbar';
import Hero from './completed/Hero';
import AIExpertise from './completed/AIExpertise';
import Services from './completed/Services';
import TrustStats from './TrustStats';
import CTA from './CTA';
import Footer from './Footer';
import ServiceCard from "./card/CardSlider";
import WorkingProcess from './completed/WorkingProcess';
import CaseStudies from './completed/CaseStudies';
import Testimonial from './completed/Testimonial';
import Pricing from './completed/Pricing';
import FAQ from './completed/FAQ';


export default function AsuXTech() {
  return (
    <div className="min-h-screen bg-brand-bg text-brand-muted font-sans antialiased">
      <style jsx global>{`
        * {
          box-sizing: border-box;
        }
        
        body {
          background-color: #0B1120;
          color: #94A3B8;
          margin: 0;
          padding: 0;
          overflow-x: hidden;
        }

        /* Gradient Text */
        .text-gradient {
          background: linear-gradient(135deg, #60A5FA 0%, #2DD4BF 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        /* Selection */
        ::selection {
          background-color: #3B82F6;
          color: white;
        }

        /* Grid Pattern Background */
        .bg-grid {
          background-size: 40px 40px;
          background-image: 
            linear-gradient(to right, rgba(255, 255, 255, 0.03) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255, 255, 255, 0.03) 1px, transparent 1px);
          mask-image: linear-gradient(to bottom, black 40%, transparent 100%);
          -webkit-mask-image: linear-gradient(to bottom, black 40%, transparent 100%);
        }

        /* Animation */
        @keyframes float {
          0% { transform: translateY(0px); }
          50% { transform: translateY(-15px); }
          100% { transform: translateY(0px); }
        }
        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        @keyframes ping {
          75%, 100% { transform: scale(2); opacity: 0; }
        }

        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
        .animate-ping {
          animation: ping 1s cubic-bezier(0, 0, 0.2, 1) infinite;
        }
        .animate-bounce {
          animation: bounce 4s infinite;
        }

        /* Card Hover Effects */
        .service-card {
          transition: all 0.3s ease;
          background: rgba(30, 41, 59, 0.6);
          border: 1px solid rgba(255, 255, 255, 0.05);
          backdrop-filter: blur(10px);
        }
        .service-card:hover {
          transform: translateY(-5px);
          border-color: #3B82F6;
          box-shadow: 0 10px 40px -10px rgba(59, 130, 246, 0.2);
          background: rgba(30, 41, 59, 0.9);
        }
      `}</style>

      <Navigation />
      <div>
      <Hero />
      </div>
      <div>
      <AIExpertise />
      </div>
      <ServiceCard />
      <Services />
      <WorkingProcess />
      <CaseStudies />
      <Testimonial /> 
      <Pricing />
      <FAQ />
      <TrustStats />
      <CTA />
      <Footer />
    </div>
  );
}