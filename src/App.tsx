import React from 'react';
import { useStore } from './store/useStore';
import { BriefInput } from './components/BriefInput';
import { WorkflowStatus } from './components/WorkflowStatus';
import { BrandBook } from './components/BrandBook';
import { AnimatePresence, motion } from 'framer-motion';

function App() {
  const { workflowPhase } = useStore();

  const renderContent = () => {
    switch (workflowPhase) {
      case 'idle':
        return <BriefInput key="input" />;
      case 'diagnosis':
      case 'research':
      case 'strategy':
      case 'creative':
        return <WorkflowStatus key="workflow" />;
      case 'complete':
        return <BrandBook key="book" />;
      default:
        return <BriefInput key="default" />;
    }
  };

  return (
    <div className="min-h-screen bg-background text-text font-body selection:bg-accent selection:text-background">
      <AnimatePresence mode="wait">
        <motion.div
          key={workflowPhase === 'idle' ? 'idle' : workflowPhase === 'complete' ? 'complete' : 'workflow'}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full h-full"
        >
          {renderContent()}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

export default App;
