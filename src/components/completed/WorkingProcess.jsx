// app/components/WorkingProcess.js
'use client'
import { motion } from 'framer-motion';
import {Upload, Zap, Bot, Link } from 'lucide-react';
import MachineLearningPipeline from './MachinelearningPipeline';

export default function WorkingProcess() {
  const steps = [
    {
      number: '01',
      title: 'Input Your Data / Prompt',
      description: 'Start by providing your data, whether it\'s true, anywhere or complete, provided for our AI to process.',
      icon: <Upload className="w-8 h-8" />
    },
    {
      number: '02',
      title: 'AI Processes Instantly',
      description: 'Our advanced models analyze your input, perform the required task, and generate the outputs.',
      icon: <Zap className="w-8 h-8" />
    },
    {
      number: '03',
      title: 'Get Output & Automate',
      description: 'Recover your high-quality music has our tools designed to fit processes for future tasks and workflows.',
      icon: <Bot className="w-8 h-8"/>
    },
    {
      number: '04',
      title: 'Integrate Your Business',
      description: 'Daily/integrate the AI-powered results into your existing applications and features processes via our API.',
      icon: <Link className="w-8 h-8" />
    }
  ]

  const mlSteps = [
    'Data preparation',
    'ML model training',
    'ML model deployment',
    'ML model testing'
  ]

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-[#0F1623]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-white text-3xl lg:text-4xl font-bold mb-6">
            A Simple, Powerful <span className="text-white">Workflow</span>
          </h2>
          <p className="text-xl text-neural-silver max-w-3xl mx-auto">
            Get from idea to production ready all in just a few simple steps.
          </p>
        </motion.div>

        {/* Main Process Steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {steps.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="text-center group service-card p-4 rounded-2xl"
            >
              <div className="relative mb-6">
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  className="w-20 h-20 mx-auto bg rounded-2xl flex items-center justify-center border-1 border-blue-400 group-hover:border-blue-400 transition-all duration-300"
                >
                  <span className="text-2xl text-blue-400">{step.icon}</span>
                </motion.div>
                <div className="absolute -top-2 -right-2 w-8 h-8 bg-neural-accent rounded-full flex items-center justify-center text-neural-chrome text-sm font-bold">
                  {step.number}
                </div>
              </div>
              
              <h3 className="text-xl font-semibold text-neural-silver mb-4">
                {step.title}
              </h3>
              <p className="text-neural-silver/80 leading-relaxed">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* ML Pipeline */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="bg-neural-metallic/50 rounded-2xl"
        >
          <h3 className="text-2xl font-bold text-neural-accent text-center mb-5">
            Machine Learning Pipeline
          </h3>
          {/* <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {mlSteps.map((step, index) => (
              <motion.div
                key={step}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center p-4 bg-neural-chrome/30 rounded-lg hover:bg-neural-accent/10 transition-colors duration-200"
              >
                <div className="text-neural-accent font-semibold">{step}</div>
              </motion.div>
            ))}
            
          </div> */}
          <MachineLearningPipeline />
        </motion.div>
      </div>
    </section>
  )
}