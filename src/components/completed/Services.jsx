import { BarChart2, Cpu, Layers, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Services() {
  return (
    <section id="solutions" className="py-24 bg-[#0f1623] border-y border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.1 }}
              >
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl font-heading font-bold text-white mb-4">
              Enterprise-Grade Capabilities
            </h2>
            <p className="text-brand-muted text-lg">
              Scalable technology solutions designed to drive efficiency and secure your competitive
              advantage.
            </p>
          </div>
        </motion.div>
        
          <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.1 }}
              >
        <div className="grid md:grid-cols-3 gap-8">
          {/* Card 1 */}
          <div className="service-card p-8 rounded-2xl">
            <div className="w-12 h-12 bg-blue-500/10 rounded-lg flex items-center justify-center mb-6 text-[#3B82F6] border border-blue-500/20">
              <BarChart2 className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-heading font-bold text-white mb-3">Predictive Analytics</h3>
            <p className="text-brand-muted leading-relaxed mb-6">
              Turn historical data into future insights. Our models forecast market trends with high
              precision to guide strategic decisions.
            </p>
            <a
              href="#"
              className="text-brand-primary font-semibold text-sm flex items-center hover:text-white transition-colors"
            >
              Learn more <ChevronRight className="w-4 h-4 ml-1" />
            </a>
          </div>

          {/* Card 2 */}
          <div className="service-card p-8 rounded-2xl">
            <div className="w-12 h-12 bg-teal-500/10 rounded-lg flex items-center justify-center mb-6 text-[#2DD4BF] border border-teal-500/20">
              <Cpu className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-heading font-bold text-white mb-3">Process Automation</h3>
            <p className="text-brand-muted leading-relaxed mb-6">
              Deploy intelligent agents to handle repetitive workflows. Reduce operational costs
              while increasing speed and accuracy.
            </p>
            <a
              href="#"
              className="text-brand-teal font-semibold text-sm flex items-center hover:text-white transition-colors"
            >
              Learn more <ChevronRight className="w-4 h-4 ml-1" />
            </a>
          </div>

          {/* Card 3 */}
          <div className="service-card p-8 rounded-2xl">
            <div className="w-12 h-12 bg-sky-500/10 rounded-lg flex items-center justify-center mb-6 text-[#0EA5E9] border border-sky-500/20">
              <Layers className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-heading font-bold text-white mb-3">Custom SaaS Platforms</h3>
            <p className="text-brand-muted leading-relaxed mb-6">
              We build robust, scalable software tailored to your specific business logic, secure by
              design and cloud-native.
            </p>
            <a
              href="#"
              className="text-brand-accent font-semibold text-sm flex items-center hover:text-white transition-colors"
            >
              Learn more <ChevronRight className="w-4 h-4 ml-1" />
            </a>
          </div>
        </div>
        </motion.div>
      </div>
    </section>
  );
}