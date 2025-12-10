// app/components/Pricing.js
'use client'
import { motion } from 'framer-motion'

export default function Pricing() {
  const plans = [
    {
      name: 'Starter',
      description: 'For individuals and small teams getting started with AI.',
      price: '$49',
      period: '/month',
      popular: false,
      features: [
        '10,000 AI Credits/month',
        'Access to Standard Models',
        'Basic Automations',
        'Community Support'
      ],
      buttonText: 'Start Free Trial',
      buttonVariant: 'primary'
    },
    {
      name: 'Pro',
      description: 'For growing businesses that need more power and features.',
      price: '$99',
      period: '/month',
      popular: true,
      features: [
        '50,000 AI Credits/month',
        'Access to Premium Models',
        'Advanced Automations',
        'Priority Email Support',
        'API Access'
      ],
      buttonText: 'Start Free Trial',
      buttonVariant: 'accent'
    },
    {
      name: 'Enterprise',
      description: 'For large organizations with specific security and support needs.',
      price: 'Custom',
      period: '',
      popular: false,
      features: [
        'Unlimited AI Credits',
        'Custom Model Training',
        'Dedicated Infrastructure',
        '24/7 Phone Support',
        'SSO & Advanced Security'
      ],
      buttonText: 'Contact Sales',
      buttonVariant: 'outline'
    }
  ]

  // <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#3B82F6] to-[#2DD4BF]">
  //             {" "}
  //             Services
  //           </span>

  return (
    <section className="py-10 bg-[#0f1623] px-4 sm:px-6 lg:px-8 bg-neural-chrome">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-white text-3xl lg:text-4xl font-bold mb-6">
            Plans for Every <span className="text-white">Scale</span>
          </h2>
          <p className="text-xl text-neural-silver max-w-2xl mx-auto">
            Choose the plan that fits your needs. Start for free, upgrade as you grow.
          </p>
        </motion.div>

        {/* card Container */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`relative service-card rounded-2xl p-6 transition-all duration-300 ${
                plan.popular
                  ? 'bg-neural-metallic border-neural-accent scale-105 shadow-2xl'
                  : 'bg-neural-metallic/50 border-neural-accent/20 hover:border-neural-accent/50'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-[#3B82F6] text-white px-4 py-1 rounded-full text-sm font-semibold">
                    MOST POPULAR
                  </span>
                </div>
              )}

              <div className="text-center mb-8">
                <h3 className="text-xl font-semibold text-white mb-2">{plan.name}</h3>
                <p className="text-[#94A3B8] text-sm mb-4">{plan.description}</p>
                
                <div className="flex items-baseline justify-center mb-4">
                  <span className="text-4xl lg:text-5xl font-bold text-white">{plan.price}</span>
                  <span className="text-[#94A3B8] ml-2">{plan.period}</span>
                </div>
              </div>

              <ul className="space-y-0 mb-8">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center text-sm text-[#94A3B8] italic mb-1">
                    <span className="text-[#1ee772] mr-3">✓</span>
                    {feature}
                  </li>
                ))}
              </ul>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`w-full py-2 font-semibold rounded-lg transition-colors duration-200 ${
                  plan.buttonVariant === 'accent'
                    ? 'border  text-white  hover:bg-[#037463]'
                    : plan.buttonVariant === 'primary'
                    ? 'border text-white  hover:bg-[#2b5f54]'
                    : 'border text-white hover:bg-[#1b534c] hover:text-neural-chrome'
                }`}
              >
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#3B82F6] to-[#2DD4BF]">
                {plan.buttonText}
                </span>
              </motion.button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}