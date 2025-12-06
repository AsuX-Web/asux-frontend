import { CheckCircle2 } from 'lucide-react';

export default function TrustStats() {
  return (
    <section className="py-20 bg-brand-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl font-heading font-bold text-white mb-6">
              Engineered for Trust & Scale
            </h2>
            <p className="text-brand-muted mb-8 leading-relaxed">
              At AsuX Tech, we prioritize stability. Our infrastructure is built on the same
              principles as the world's leading tech giants, ensuring your critical business
              operations never falter.
            </p>
            <ul className="space-y-4">
              <li className="flex items-center text-gray-300">
                <CheckCircle2 className="w-5 h-5 text-brand-primary mr-3" />
                <span>Enterprise-grade Security (ISO 27001 ready)</span>
              </li>
              <li className="flex items-center text-gray-300">
                <CheckCircle2 className="w-5 h-5 text-brand-primary mr-3" />
                <span>Cloud-Native Scalability (AWS/Azure)</span>
              </li>
              <li className="flex items-center text-gray-300">
                <CheckCircle2 className="w-5 h-5 text-brand-primary mr-3" />
                <span>24/7 Dedicated Support Teams</span>
              </li>
            </ul>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-brand-surface border border-white/5 p-6 rounded-xl text-center hover:border-brand-primary/50 transition-colors">
              <h4 className="text-4xl font-bold text-brand-primary mb-2">98%</h4>
              <p className="text-xs text-gray-500 uppercase font-semibold tracking-widest">
                Retention
              </p>
            </div>
            <div className="bg-brand-surface border border-white/5 p-6 rounded-xl text-center hover:border-brand-teal/50 transition-colors">
              <h4 className="text-4xl font-bold text-brand-teal mb-2">50+</h4>
              <p className="text-xs text-gray-500 uppercase font-semibold tracking-widest">Clients</p>
            </div>
            <div className="bg-brand-surface border border-white/5 p-6 rounded-xl text-center hover:border-brand-accent/50 transition-colors">
              <h4 className="text-4xl font-bold text-brand-accent mb-2">10M+</h4>
              <p className="text-xs text-gray-500 uppercase font-semibold tracking-widest">
                Predictions
              </p>
            </div>
            <div className="bg-brand-surface border border-white/5 p-6 rounded-xl text-center hover:border-white/20 transition-colors">
              <h4 className="text-4xl font-bold text-white mb-2">24/7</h4>
              <p className="text-xs text-gray-500 uppercase font-semibold tracking-widest">
                Monitoring
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}