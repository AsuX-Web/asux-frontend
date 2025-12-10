// app/components/CaseStudies.js
"use client";
import { BarChart2, Cpu, Layers, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";

export default function CaseStudies() {
  const cases = [
    {
      name: "E-commerce",
      title: "Automated Product Descriptions",
      desc: "Generated thousands of unique, SEO-friendly produfct descriptions, saving hundreds of manual work hours.",
      footerNumber: "+400%",
      footerPara: "Increase in Content Production Speed",
    },
    {
      name: "Fintech",
      title: "AI-Powerd Fraud Detection",
      desc: "Implemented a real-time transaction analysis mode, suspicious activity with high accuracy",
      footerNumber: "-75%",
      footerPara: "Reduction in Frauddent Transaction",
    },
    {
      name: "Healthcare",
      title: "Medical Imaging Analysis",
      desc: "Generated thousands of unique, SEO-friendly produfct descriptions, saving hundreds of manual work hours.",
      footerNumber: "5x",
      footerPara: "Faster Deployment of New Models",
    },
  ];

  return (
    <section
      id="solutions"
      className="py-24 bg-[#0f1623] border-y border-white/5"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl font-heading font-bold text-white mb-4">
              Trusted by Industry Leaders
            </h2>
            <p className="text-brand-muted text-lg">
              See how Asux AI is driving real-world results for businesses like
              yours.
            </p>
          </div>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {cases.map((item, index) => {
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.1 }}
              >
                {/* Card */}
                <div className="service-card relative p-8 rounded-2xl h-85">
                  {/* <div className="w-12 h-12 bg-blue-500/10 rounded-lg flex items-center justify-center mb-6 text-[#3B82F6] border border-blue-500/20">
              <BarChart2 className="w-6 h-6" />
            </div> */}
                  <h4>{item.name}</h4>
                  <h3 className="text-xl font-heading font-bold text-white mb-3">
                    {item.title}
                  </h3>
                  <p className="text-brand-muted leading-relaxed mb-6">
                    {item.desc}
                  </p>
                  <div className="border-t border-y-1/5  h-20 max-w-full absolute bottom-0">
                    <h3 className="font-bold text-white">{item.footerNumber}</h3>
                    <p className="text-sm">{item.footerPara}</p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
        <button className="mt-12 inline-flex items-center text-sm font-medium text-[#3B82F6] hover:underline">
          View All Case Studies
          <ChevronRight className="w-4 h-4 ml-1" />
        </button>
      </div>
    </section>
  );
}
