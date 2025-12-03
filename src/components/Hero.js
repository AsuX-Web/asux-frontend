// app/components/Hero.js
'use client'
import { motion } from 'framer-motion'
import { useState } from 'react'

export default function Hero() {
  const [activeProject, setActiveProject] = useState('chatbot')

  const projects = {
    chatbot: {
      title: 'My Projects / Chatbot',
      content: [
        { type: 'prompt', label: 'Prompt Template', text: 'Answer the user as if you were a private.' },
        { type: 'user', text: 'User: (User_Input) (Variable_2)' }
      ]
    },
    codegen: {
      title: 'Code Generator',
      content: [
        { type: 'code', language: 'python', code: 'def fibonacci(n):\n  if n < 1:\n    return n\n  else:\n    return fibonacci(n-1) + fibonacci(n-2)' }
      ]
    },
    agent: {
      title: 'Agent',
      content: [
        { type: 'text', text: "Define the agent's role and capabilities, then a message to complete using added build." },
        { type: 'prompt', text: 'Perspect You are a helpful assistant.' }
      ]
    },
    analyzer: {
      title: 'Data Analyzer',
      content: [
        { type: 'text', text: 'Process and machine structured data to find insights.' },
        { type: 'status', text: 'Status: Complete' }
      ]
    }
  }

  return (
    <section className="pt-20 pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-neural-chrome to-neural-metallic">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Main Hero Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <h1 className="text-5xl lg:text-6xl font-bold leading-tight">
              Build the Future with{' '}
              <span className="text-neural-accent bg-gradient-to-r from-neural-accent to-blue-500 bg-clip-text text-transparent">
                Intelligent Code
              </span>
            </h1>
            
            <p className="text-xl text-neural-silver leading-relaxed">
              AsuX AI empowers developers and businesses by generating robust, efficient, and scalable code. 
              We turn your ideas into reality, faster than ever before, accelerating development cycles and 
              enabling your team to focus on innovation instead of boilerplate.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-neural-accent text-neural-chrome font-semibold rounded-lg hover:bg-blue-500 transition-colors duration-200"
              >
                SIGN UP FOR FREE
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 border border-neural-accent text-neural-accent font-semibold rounded-lg hover:bg-neural-accent hover:text-neural-chrome transition-all duration-200"
              >
                CONTACT US
              </motion.button>
            </div>
          </motion.div>

          {/* Interactive Project Showcase */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="bg-neural-metallic/50 border border-neural-accent/20 rounded-2xl p-6 backdrop-blur-sm"
          >
            {/* Project Tabs */}
            <div className="flex space-x-4 mb-6 overflow-x-auto">
              {Object.keys(projects).map((key) => (
                <button
                  key={key}
                  onClick={() => setActiveProject(key)}
                  className={`px-4 py-2 rounded-lg whitespace-nowrap transition-all duration-200 ${
                    activeProject === key
                      ? 'bg-neural-accent text-neural-chrome'
                      : 'text-neural-silver hover:text-white'
                  }`}
                >
                  {projects[key].title}
                </button>
              ))}
            </div>

            {/* Project Content */}
            <div className="space-y-4">
              {projects[activeProject].content.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className={`p-4 rounded-lg ${
                    item.type === 'code' ? 'bg-black/50 font-mono text-sm' :
                    item.type === 'prompt' ? 'bg-neural-accent/10 border-l-4 border-neural-accent' :
                    'bg-neural-metallic/30'
                  }`}
                >
                  {item.type === 'code' ? (
                    <pre className="text-green-400">{item.code}</pre>
                  ) : (
                    <p className="text-neural-silver">{item.text}</p>
                  )}
                </motion.div>
              ))}
            </div>

            {/* Additional Elements */}
            <div className="mt-6 grid grid-cols-2 gap-4">
              <div className="text-center p-4 bg-neural-metallic/30 rounded-lg">
                <div className="text-neural-accent font-semibold">A+ A/B</div>
              </div>
              <div className="text-center p-4 bg-neural-metallic/30 rounded-lg">
                <div className="text-neural-accent font-semibold">AN CALL</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}