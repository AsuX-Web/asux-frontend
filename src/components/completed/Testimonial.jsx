// app/components/CaseStudies.js
"use client";
import { BarChart2, Cpu, Layers, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";

export default function Testimonial() {
  const clientReview = [
    {
      clientname: "Jone Doe",
      review:
        "Generated thousands of unique, SEO-friendly produfct descriptions, saving hundreds of manual work hours.",
      clientDesignation: " CEO, E-commerce Inc.",
    },
    {
      clientname: "Sarah Lee",
      review:
        "Implemented a real-time transaction analysis mode, suspicious activity with high accuracy",
      clientDesignation: " CTO, Fintech Solutions",
    },
    {
      clientname: "Michael Smith",
      review:
        "Theiw AI solutions significantly improved our medical imaging analysis, leading to faster and more accurate diagnoses.",
      clientDesignation: "Head of AI, HealthTech Co.",
    },
  ];


  const stats = [
    {
      label: "Businesses Powered",
      value: "500+",
    },
    {
      label: "API Calls Per Month",
      value: "1M+",
    },
    {
      label: "Customer Satisfaction",
      value: "99%",
    },
    {
      label: "Enterpris Support",
      value: "24/7",
    }
  ]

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
              What Our Clients Say
            </h2>
            {/* <p className="text-brand-muted text-lg">
             
            </p> */}
          </div>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {clientReview.map((item, index) => {
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.1 }}
              >
                {/* Card 1 */}
                <div className="service-card relative p-5 rounded-2xl h-45">
                  <p className="text-[#94A3B8] text-sm italic leading-relaxed mb-6">
                    {'"' + item.review + '"'}
                  </p>
                  <div className="max-w-full  absolute bottom-5 ">
                    <h3 className="text-white">{item.clientname}</h3>
                    <p className="text-sm">{item.clientDesignation}</p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-8">
          {stats.map((stat, index) => {
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.1 }}
              >
            <div key={index} className="mt-10 text-center">
              <span className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#3B82F6] to-[#43f0d9]">
                {stat.value}
              </span>
              <p className="text-[#94A3B8]">{stat.label}</p>
            </div>
            </motion.div>)
          })}
        </div>
      </div>
    </section>
  );
}
