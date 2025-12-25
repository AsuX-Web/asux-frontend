// app/components/FAQ.js
'use client'
import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null)

  const faqs = [
    {
      question: 'How secure is my data with AsuX AI?',
      answer: 'Your data security is our top priority. We implement enterprise-grade encryption, comply with industry standards, and ensure your data remains confidential and protected.'
    },
    {
      question: 'Can I customize AI Agents for my specific workflow?',
      answer: 'Yes, our platform allows extensive customization of AI agents to fit your unique business processes and workflow requirements.'
    },
    {
      question: 'What Large Language Models (LLMs) can I use?',
      answer: 'We support multiple state-of-the-art LLMs including GPT-4, Claude, and our proprietary models, with flexibility to choose the best model for your use case.'
    },
    {
      question: 'How does the Free Trial work?',
      answer: 'Start with full access to our platform features with generous usage limits. No credit card required upfront, and you can upgrade anytime.'
    }
  ]

  return (
    <section className="py-20 px-4 bg-[#0f1623] sm:px-6 lg:px-8 bg-neural-metallic">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* FAQ Section */}
          <div>
            <motion.h2
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="text-3xl lg:text-4xl font-bold mb-8"
            >
                 <span className='text-white'>Frequently Asked Questions</span> 
                
            </motion.h2>

            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="border bg border-neural-accent/20 rounded-lg bg-neural-chrome/30"
                >
                  <button
                    onClick={() => setOpenIndex(openIndex === index ? null : index)}
                    className="w-full px-6 py-4 text-left flex justify-between items-center hover:bg-neural-accent/5 transition-colors duration-200"
                  >
                    <span className="text-lg font-semibold text-neural-silver">
                      {faq.question}
                    </span>
                    <motion.span
                      animate={{ rotate: openIndex === index ? 45 : 0 }}
                      className="text-neural-accent text-xl"
                    >
                      +
                    </motion.span>
                  </button>
                  
                  <AnimatePresence>
                    {openIndex === index && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <div className="px-6 pb-4">
                          <p className="text-neural-silver/80 leading-relaxed">
                            {faq.answer}
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Newsletter Section */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="bg border rounded-2xl p-8 backdrop-blur-sm"
          >
            <h3 className="text-3xl font-bold text-center mb-4">
               <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#3B82F6] to-[#2DD4BF]">
                  Join Our Newsletter
               </span>
              
            </h3>
            <p className="text-neural-silver mb-6">
              Stay ahead of the curve with the latest in AI innovation, product updates, 
              and exclusive insights delivered to your inbox.
            </p>

            <form className="space-y-4">
              <div>
                <label htmlFor="email" className="sr-only">Email address</label>
                <input
                  type="email"
                  id="email"
                  placeholder="Enter your email address"
                  className="w-full px-4 py-3 bg-neural-metallic border border-neural-accent/30 rounded-lg text-neural-silver placeholder-neural-silver/50 focus:outline-none focus:border-neural-accent transition-colors duration-200"
                />
              </div>
              
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                type="submit"
                className="w-full py-3 bg-neural-accent text-neural-chrome font-semibold rounded-lg hover:bg-blue-900 transition-colors duration-200"
              >
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#3B82F6] to-[#2DD4BF]">
                Subscribe
              </span>
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}