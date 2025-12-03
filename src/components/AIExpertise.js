// app/components/AIExpertise.js
'use client'
import { motion } from 'framer-motion'
import { useState } from 'react'

export default function AIExpertise() {
  const [activeTab, setActiveTab] = useState('cv')

  const expertise = [
    {
      id: 'cv',
      title: 'Computer Vision (CV)',
      description: 'VisionX, being a leader among AI technology companies, builds computer vision models that use fixed or on-device camera images and video feeds to understand the context of the scenery, detect objects and text, and capture detailed attributes. This creates a Google Analytics look-alike of the physical world for intelligent and actionable insights.',
      icon: '👁️'
    },
    {
      id: 'nlp',
      title: 'Natural Language Processing',
      description: 'Advanced NLP models that understand, interpret, and generate human language with contextual awareness and semantic understanding.',
      icon: '💬'
    },
    {
      id: 'ds',
      title: 'Data Science',
      description: 'Comprehensive data analysis, machine learning model development, and predictive analytics to drive data-informed decisions.',
      icon: '📊'
    },
    {
      id: 'genai',
      title: 'Generative AI',
      description: 'Cutting-edge generative models for content creation, code generation, and innovative AI-driven solutions.',
      icon: '🎨'
    }
  ]

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-neural-metallic">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            AI <span className="text-neural-accent">Expertise</span>
          </h2>
          <p className="text-xl text-neural-silver max-w-3xl mx-auto">
            A single AI type can help solve a business problem, but in many situations, the collection of 
            AI solutions achieves the maximum outcome. As a trusted AI development company, we leverage 
            the following AI capabilities to help businesses achieve specific outcomes.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Expertise Tabs */}
          <div className="space-y-6">
            {expertise.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`p-6 rounded-2xl cursor-pointer transition-all duration-300 ${
                  activeTab === item.id
                    ? 'bg-neural-accent/20 border-2 border-neural-accent'
                    : 'bg-neural-chrome/30 border-2 border-transparent hover:border-neural-accent/50'
                }`}
                onClick={() => setActiveTab(item.id)}
              >
                <div className="flex items-center space-x-4">
                  <div className="text-3xl">{item.icon}</div>
                  <h3 className="text-2xl font-semibold text-neural-silver">{item.title}</h3>
                </div>
                {activeTab === item.id && (
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="mt-4 text-neural-silver/80 leading-relaxed"
                  >
                    {item.description}
                  </motion.p>
                )}
              </motion.div>
            ))}
          </div>

          {/* AI Studio Showcase */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="bg-neural-chrome/50 border border-neural-accent/20 rounded-2xl p-8 backdrop-blur-sm"
          >
            <div className="text-center mb-8">
              <h3 className="text-3xl font-bold text-neural-accent mb-4">AsuX AI Studio</h3>
              <p className="text-neural-silver">Experience the power of integrated AI capabilities</p>
            </div>

            {/* Studio Visual */}
            <div className="relative h-64 bg-gradient-to-br from-neural-accent/20 to-blue-500/20 rounded-xl mb-6 flex items-center justify-center">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute w-32 h-32 border-4 border-neural-accent/30 rounded-full"
              />
              <motion.div
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="text-neural-accent text-4xl"
              >
                🚀
              </motion.div>
            </div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full py-4 bg-neural-accent text-neural-chrome font-semibold rounded-lg hover:bg-blue-500 transition-colors duration-200"
            >
              Explore Studio
            </motion.button>
          </motion.div>
        </div>
      </div>
    </section>
  )
}