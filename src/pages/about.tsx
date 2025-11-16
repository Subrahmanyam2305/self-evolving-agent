import React from 'react';
import Head from 'next/head';
import MainLayout from '@/components/layout/MainLayout';
import { motion } from 'framer-motion';

const AboutPage = () => {
  return (
    <MainLayout>
      <Head>
        <title>About the Agent - TRULY-Self-Evolving-Agent</title>
      </Head>
      
      <div className="ml-20 md:ml-64">
        <h1 className="text-2xl font-bold mb-6">About the Agent</h1>
        
        {/* Hero Section */}
        <div className="panel neon-border border-neon-blue mb-8">
          <div className="flex flex-col md:flex-row items-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="relative mb-6 md:mb-0 md:mr-8"
            >
              <motion.div 
                className="h-40 w-40 rounded-full bg-gradient-to-r from-neon-blue to-neon-purple"
                animate={{ 
                  boxShadow: [
                    '0 0 10px rgba(79, 172, 254, 0.5), 0 0 20px rgba(79, 172, 254, 0.3)',
                    '0 0 15px rgba(139, 92, 246, 0.5), 0 0 30px rgba(139, 92, 246, 0.3)',
                    '0 0 10px rgba(79, 172, 254, 0.5), 0 0 20px rgba(79, 172, 254, 0.3)'
                  ]
                }}
                transition={{ duration: 2, repeat: Infinity }}
              />
              <motion.div 
                className="absolute inset-0 rounded-full border-4 border-transparent"
                animate={{ 
                  rotate: 360,
                  borderLeftColor: 'rgba(79, 172, 254, 0.7)',
                  borderRightColor: 'rgba(139, 92, 246, 0.7)'
                }}
                transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
              />
            </motion.div>
            
            <div>
              <motion.h2 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.5 }}
                className="text-2xl font-bold mb-4"
              >
                TRULY-Self-Evolving-Agent: The Self-Evolving AI Assistant
              </motion.h2>
              
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.5 }}
                className="text-gray-300 mb-4"
              >
                TRULY-Self-Evolving-Agent is a groundbreaking AI agent with the unique ability to identify its own limitations and request specific data to improve itself. By collaborating with human contributors through our marketplace, the agent continuously evolves its capabilities.
              </motion.p>
              
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7, duration: 0.5 }}
                className="flex flex-wrap gap-2"
              >
                <span className="badge badge-blue">Self-Improving</span>
                <span className="badge badge-purple">Human Collaboration</span>
                <span className="badge badge-cyan">Continuous Learning</span>
              </motion.div>
            </div>
          </div>
        </div>
        
        {/* How It Works Section */}
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.5 }}
          className="text-xl font-bold mb-4"
        >
          How Self-Evolution Works
        </motion.h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1, duration: 0.5 }}
            className="panel neon-border border-neon-blue"
          >
            <div className="flex justify-center mb-4">
              <div className="h-16 w-16 rounded-full bg-dark-card flex items-center justify-center text-neon-blue text-2xl font-bold border border-neon-blue">
                1
              </div>
            </div>
            <h3 className="text-lg font-semibold text-center mb-2">Agent Self-Assessment</h3>
            <p className="text-sm text-gray-300">
              The agent continuously monitors its performance and identifies areas where it needs improvement. When it detects a limitation, it creates a specific data request.
            </p>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.3, duration: 0.5 }}
            className="panel neon-border border-neon-purple"
          >
            <div className="flex justify-center mb-4">
              <div className="h-16 w-16 rounded-full bg-dark-card flex items-center justify-center text-neon-purple text-2xl font-bold border border-neon-purple">
                2
              </div>
            </div>
            <h3 className="text-lg font-semibold text-center mb-2">Human Data Collection</h3>
            <p className="text-sm text-gray-300">
              Humans provide the requested data through our marketplace. Contributors are rewarded for high-quality submissions that match the agent's specific needs.
            </p>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.5, duration: 0.5 }}
            className="panel neon-border border-neon-cyan"
          >
            <div className="flex justify-center mb-4">
              <div className="h-16 w-16 rounded-full bg-dark-card flex items-center justify-center text-neon-cyan text-2xl font-bold border border-neon-cyan">
                3
              </div>
            </div>
            <h3 className="text-lg font-semibold text-center mb-2">Fine-tuning & Evolution</h3>
            <p className="text-sm text-gray-300">
              The collected data is used to fine-tune the agent's models, resulting in measurable improvements in its capabilities and a new, more capable version of the agent.
            </p>
          </motion.div>
        </div>
        
        {/* Safety Notes */}
        <div className="panel neon-border border-neon-blue mb-8">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.7, duration: 0.5 }}
            className="text-xl font-bold mb-4"
          >
            Safety & Ethics
          </motion.h2>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.9, duration: 0.5 }}
          >
            <p className="mb-4 text-gray-300">
              TRULY-Self-Evolving-Agent is built with safety and ethics at its core. Our approach to AI safety includes:
            </p>
            
            <div className="space-y-3">
              <div className="flex items-start">
                <div className="h-5 w-5 rounded-full bg-gradient-to-r from-neon-blue to-neon-purple mr-3 mt-0.5" />
                <p className="text-gray-300">Human oversight at every stage of the evolution process</p>
              </div>
              
              <div className="flex items-start">
                <div className="h-5 w-5 rounded-full bg-gradient-to-r from-neon-blue to-neon-purple mr-3 mt-0.5" />
                <p className="text-gray-300">Transparent data usage and processing policies</p>
              </div>
              
              <div className="flex items-start">
                <div className="h-5 w-5 rounded-full bg-gradient-to-r from-neon-blue to-neon-purple mr-3 mt-0.5" />
                <p className="text-gray-300">Continuous monitoring for bias and harmful outputs</p>
              </div>
              
              <div className="flex items-start">
                <div className="h-5 w-5 rounded-full bg-gradient-to-r from-neon-blue to-neon-purple mr-3 mt-0.5" />
                <p className="text-gray-300">Ethical review board for all major capability upgrades</p>
              </div>
            </div>
          </motion.div>
        </div>
        
        {/* Team & Credits */}
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.1, duration: 0.5 }}
          className="text-xl font-bold mb-4"
        >
          Team & Project Credits
        </motion.h2>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.3, duration: 0.5 }}
          className="panel neon-border border-neon-purple mb-8"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="h-20 w-20 rounded-full bg-gradient-to-r from-neon-blue to-neon-purple mx-auto mb-3" />
              <p className="font-medium">Jane Smith</p>
              <p className="text-sm text-gray-400">Lead AI Engineer</p>
            </div>
            
            <div className="text-center">
              <div className="h-20 w-20 rounded-full bg-gradient-to-r from-neon-purple to-neon-cyan mx-auto mb-3" />
              <p className="font-medium">John Doe</p>
              <p className="text-sm text-gray-400">Data Science Lead</p>
            </div>
            
            <div className="text-center">
              <div className="h-20 w-20 rounded-full bg-gradient-to-r from-neon-cyan to-neon-blue mx-auto mb-3" />
              <p className="font-medium">Alex Johnson</p>
              <p className="text-sm text-gray-400">UI/UX Designer</p>
            </div>
            
            <div className="text-center">
              <div className="h-20 w-20 rounded-full bg-gradient-to-r from-neon-blue to-neon-purple mx-auto mb-3" />
              <p className="font-medium">Sam Lee</p>
              <p className="text-sm text-gray-400">Ethics Officer</p>
            </div>
          </div>
        </motion.div>
        
        <div className="text-center text-gray-400 text-sm mb-8">
          <p>© 2023 TRULY-Self-Evolving-Agent. All rights reserved.</p>
          <p className="mt-1">A project created for the Self-Evolving AI Hackathon.</p>
        </div>
      </div>
    </MainLayout>
  );
};

export default AboutPage;
