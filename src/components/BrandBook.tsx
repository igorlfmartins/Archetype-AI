import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Download, RefreshCw, FileText } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { useStore } from '../store/useStore';
import clsx from 'clsx';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

export const BrandBook: React.FC = () => {
  const { brandDNA, reset } = useStore();
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);

  useEffect(() => {
    if (brandDNA?.visuals.typography) {
      const { header_font_name, body_font_name } = brandDNA.visuals.typography;
      const link = document.createElement('link');
      link.href = `https://fonts.googleapis.com/css2?family=${header_font_name.replace(/ /g, '+')}:wght@400;700&family=${body_font_name.replace(/ /g, '+')}:wght@400;500;700&display=swap`;
      link.rel = 'stylesheet';
      document.head.appendChild(link);
      return () => {
        document.head.removeChild(link);
      };
    }
  }, [brandDNA]);

  if (!brandDNA) return null;

  const slides = brandDNA.content;
  const currentSlide = slides[currentSlideIndex];
  const { palette, typography } = brandDNA.visuals;

  const nextSlide = () => {
    if (currentSlideIndex < slides.length - 1) {
      setCurrentSlideIndex(prev => prev + 1);
    }
  };

  const prevSlide = () => {
    if (currentSlideIndex > 0) {
      setCurrentSlideIndex(prev => prev - 1);
    }
  };

  const handleDownloadMD = () => {
    const mdContent = slides.map(slide => `# ${slide.title}\n\n${slide.markdown_body}`).join('\n\n---\n\n');
    const blob = new Blob([mdContent], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${brandDNA.identity.name.replace(/\s+/g, '_')}_BrandBook.md`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  const handleExportPDF = () => {
    window.print();
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-background text-text p-8 overflow-hidden">
      
      {/* Main Slide Container */}
      <div 
        id="brand-book-slides-container"
        className="relative w-full max-w-6xl aspect-video bg-panel border border-border shadow-2xl overflow-hidden"
        style={{
          fontFamily: typography.body_font_name,
        }}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlideIndex}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="w-full h-full p-16 flex flex-col relative"
          >
            {/* Header / Brand Mark */}
            <div className="absolute top-8 left-8 flex items-center space-x-4">
               <span className="text-xs font-mono text-gray-500 uppercase tracking-widest">
                 {brandDNA.identity.name} // {brandDNA.identity.tagline}
               </span>
            </div>

            {/* Slide Content */}
            <div className="flex-1 flex flex-col justify-center">
              <h2 
                className="text-5xl md:text-6xl mb-8 uppercase tracking-tight"
                style={{ fontFamily: typography.header_font_name, color: palette.primary_hex }}
              >
                {currentSlide.title}
              </h2>
              
              <div className="prose prose-invert prose-lg max-w-none">
                <ReactMarkdown
                  components={{
                    h1: ({node, ...props}) => <h3 className="text-2xl font-bold mb-4" style={{color: palette.secondary_hex}} {...props} />,
                    p: ({node, ...props}) => <p className="mb-4 text-gray-300 leading-relaxed" {...props} />,
                    strong: ({node, ...props}) => <strong className="font-bold text-white" {...props} />,
                    ul: ({node, ...props}) => <ul className="list-disc pl-5 mb-4 space-y-2" {...props} />,
                    li: ({node, ...props}) => <li className="text-gray-300" {...props} />,
                  }}
                >
                  {currentSlide.markdown_body}
                </ReactMarkdown>
              </div>
            </div>

            {/* Footer */}
            <div className="absolute bottom-8 right-8 text-xs font-mono text-gray-600">
              SLIDE {currentSlideIndex + 1} / {slides.length}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Control Bar */}
      <div className="mt-8 flex items-center space-x-8">
        <div className="flex space-x-2">
          <button onClick={prevSlide} disabled={currentSlideIndex === 0} className="p-3 hover:bg-white/10 rounded-full transition-colors disabled:opacity-30">
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button onClick={nextSlide} disabled={currentSlideIndex === slides.length - 1} className="p-3 hover:bg-white/10 rounded-full transition-colors disabled:opacity-30">
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        <div className="h-8 w-[1px] bg-gray-800" />

        <div className="flex space-x-4">
          <button onClick={handleDownloadMD} className="flex items-center space-x-2 px-4 py-2 hover:bg-white/10 rounded text-xs font-mono uppercase tracking-wider transition-colors">
            <Download className="w-4 h-4" />
            <span>Download MD</span>
          </button>
          <button onClick={handleExportPDF} className="flex items-center space-x-2 px-4 py-2 hover:bg-white/10 rounded text-xs font-mono uppercase tracking-wider transition-colors">
            <FileText className="w-4 h-4" />
            <span>Export PDF</span>
          </button>
        </div>

        <div className="h-8 w-[1px] bg-gray-800" />

        <button onClick={reset} className="flex items-center space-x-2 px-4 py-2 hover:bg-red-500/10 text-destructive hover:text-red-400 rounded text-xs font-mono uppercase tracking-wider transition-colors">
          <RefreshCw className="w-4 h-4" />
          <span>Reset</span>
        </button>
      </div>

    </div>
  );
};
