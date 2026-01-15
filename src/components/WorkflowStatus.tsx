import React from 'react';
import { motion } from 'framer-motion';
import { useStore } from '../store/useStore';
import { Loader2 } from 'lucide-react';
import clsx from 'clsx';

const phases = [
  { id: 'diagnosis', label: 'Analyzing Needs' },
  { id: 'research', label: 'Market Research' },
  { id: 'strategy', label: 'Strategy Development' },
  { id: 'creative', label: 'Creative Direction' },
];

export const WorkflowStatus: React.FC = () => {
  const { workflowPhase, statusMessage, progress } = useStore();

  const getCurrentPhaseIndex = () => {
    return phases.findIndex(p => p.id === workflowPhase);
  };

  const currentPhaseIndex = getCurrentPhaseIndex();

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-background text-text p-8">
      <div className="w-full max-w-4xl space-y-16">
        
        {/* Status Text */}
        <div className="text-center space-y-4">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            key={statusMessage}
            className="flex items-center justify-center space-x-3"
          >
            <Loader2 className="w-5 h-5 animate-spin text-gray-500" />
            <span className="font-mono text-sm text-gray-400 uppercase tracking-widest">
              {statusMessage}
            </span>
          </motion.div>
        </div>

        {/* Timeline Visualizer */}
        <div className="relative">
          {/* Progress Bar Background */}
          <div className="absolute top-1/2 left-0 w-full h-0.5 bg-gray-800 -translate-y-1/2" />
          
          {/* Active Progress Bar */}
          <motion.div 
            className="absolute top-1/2 left-0 h-0.5 bg-white -translate-y-1/2"
            initial={{ width: '0%' }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.5 }}
          />

          {/* Steps */}
          <div className="relative flex justify-between">
            {phases.map((phase, index) => {
              const isActive = index === currentPhaseIndex;
              const isCompleted = index < currentPhaseIndex;
              
              return (
                <div key={phase.id} className="flex flex-col items-center space-y-4">
                  <motion.div
                    initial={false}
                    animate={{
                      scale: isActive ? 1.2 : 1,
                      backgroundColor: isActive || isCompleted ? '#ffffff' : '#0a0a0a',
                      borderColor: isActive || isCompleted ? '#ffffff' : '#333333'
                    }}
                    className={clsx(
                      "w-4 h-4 rounded-full border-2 z-10 transition-colors duration-300",
                      isActive && "shadow-[0_0_15px_rgba(255,255,255,0.5)]"
                    )}
                  />
                  <span className={clsx(
                    "text-xs font-mono uppercase tracking-wider transition-colors duration-300 absolute top-8 w-32 text-center",
                    isActive || isCompleted ? "text-white" : "text-gray-600"
                  )}>
                    {phase.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
