import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useStore } from '../store/useStore';
import { geminiService } from '../services/geminiService';

export const BriefInput: React.FC = () => {
  const { 
    brandName, 
    context, 
    setBrandName, 
    setContext, 
    setWorkflowPhase, 
    setProgress, 
    setStatusMessage,
    setBrandDNA
  } = useStore();

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleStart = async () => {
    if (!brandName || !context) return;
    
    setIsSubmitting(true);
    setWorkflowPhase('diagnosis');
    
    try {
      const dna = await geminiService.runAnalysis(
        brandName, 
        context, 
        (phase, progress, message) => {
          setWorkflowPhase(phase as any);
          setProgress(progress);
          setStatusMessage(message);
        }
      );
      
      setBrandDNA(dna);
      setWorkflowPhase('complete');
    } catch (error) {
      console.error(error);
      setStatusMessage('Error during analysis. Please try again.');
      setWorkflowPhase('idle');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-background text-text p-8">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="w-full max-w-2xl space-y-12"
      >
        <div className="space-y-2 text-center">
          <h1 className="text-sm font-mono tracking-widest text-gray-500">ARCHETYPE AI // CORE</h1>
        </div>

        <div className="space-y-8">
          <div className="space-y-2">
            <label className="text-xs font-mono text-gray-500 uppercase">Brand Name</label>
            <input
              type="text"
              value={brandName}
              onChange={(e) => setBrandName(e.target.value)}
              placeholder="ENTER BRAND NAME"
              className="w-full bg-transparent border-b border-border py-4 text-4xl md:text-6xl font-display uppercase tracking-tighter focus:outline-none focus:border-white transition-colors placeholder:text-gray-800"
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-mono text-gray-500 uppercase">Context / Materials / URL</label>
            <textarea
              value={context}
              onChange={(e) => setContext(e.target.value)}
              placeholder="Paste company description, mission, or website URL..."
              className="w-full h-40 bg-panel/50 border border-border p-4 text-lg font-body text-gray-300 focus:outline-none focus:border-white/20 transition-colors resize-none rounded-sm"
            />
          </div>
        </div>

        <div className="flex justify-end">
          <button
            onClick={handleStart}
            disabled={!brandName || !context || isSubmitting}
            className={`
              group flex items-center space-x-3 px-8 py-4 bg-white text-black font-mono text-sm tracking-wider
              disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-200 transition-all
            `}
          >
            <span>INITIATE ANALYSIS</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </motion.div>
    </div>
  );
};
