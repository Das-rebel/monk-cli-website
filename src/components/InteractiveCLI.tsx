'use client';

import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface TerminalLine {
  id: number;
  type: 'command' | 'output' | 'success' | 'error' | 'info';
  content: string;
  delay?: number;
}

const InteractiveCLI: React.FC = () => {
  const [currentLineIndex, setCurrentLineIndex] = useState(0);
  const [currentCharIndex, setCurrentCharIndex] = useState(0);
  const [displayedLines, setDisplayedLines] = useState<TerminalLine[]>([]);
  const [isTyping, setIsTyping] = useState(true);
  const [showCursor, setShowCursor] = useState(true);

  const terminalSequence = useMemo<TerminalLine[]>(() => [
    { id: 1, type: 'command', content: '$ monk init project' },
    { id: 2, type: 'success', content: '✓ TreeQuest orchestrator initialized' },
    { id: 3, type: 'info', content: '⚡ Setting up specialized agents...' },
    { id: 4, type: 'command', content: '$ monk deploy --agents=parallel' },
    { id: 5, type: 'success', content: '✓ 4 specialized agents deployed' },
    { id: 6, type: 'success', content: '✓ Performance: +12.3 points vs competitors' },
    { id: 7, type: 'info', content: '📊 Real-time analytics active' },
    { id: 8, type: 'command', content: '$ monk benchmark --show' },
    { id: 9, type: 'success', content: '✓ MONK: 90.0 | Cursor: 77.7 | Continue: 75.5' },
    { id: 10, type: 'info', content: '🚀 TreeQuest orchestration complete' }
  ], []);

  useEffect(() => {
    if (currentLineIndex >= terminalSequence.length) {
      // Restart the sequence after a delay
      const restartTimer = setTimeout(() => {
        setCurrentLineIndex(0);
        setCurrentCharIndex(0);
        setDisplayedLines([]);
        setIsTyping(true);
      }, 3000);
      return () => clearTimeout(restartTimer);
    }

    const currentLine = terminalSequence[currentLineIndex];
    
    if (currentCharIndex < currentLine.content.length) {
      // Type character by character
      const typingTimer = setTimeout(() => {
        setCurrentCharIndex(prev => prev + 1);
      }, currentLine.type === 'command' ? 60 : 30); // Slower for commands, faster for output
      
      return () => clearTimeout(typingTimer);
    } else {
      // Line is complete, add to displayed lines and move to next
      const lineCompleteTimer = setTimeout(() => {
        setDisplayedLines(prev => [...prev, {
          ...currentLine,
          content: currentLine.content
        }]);
        setCurrentLineIndex(prev => prev + 1);
        setCurrentCharIndex(0);
      }, currentLine.type === 'command' ? 800 : 400); // Longer pause after commands
      
      return () => clearTimeout(lineCompleteTimer);
    }
  }, [currentLineIndex, currentCharIndex, terminalSequence]);

  useEffect(() => {
    // Cursor blink animation
    const cursorTimer = setInterval(() => {
      setShowCursor(prev => !prev);
    }, 500);
    
    return () => clearInterval(cursorTimer);
  }, []);

  const getLineStyle = (type: string) => {
    switch (type) {
      case 'command':
        return 'text-primary-300 font-mono';
      case 'success':
        return 'text-accent-green font-mono';
      case 'error':
        return 'text-accent-red font-mono';
      case 'info':
        return 'text-accent-blue font-mono';
      default:
        return 'text-code-text font-mono';
    }
  };

  const getPromptSymbol = (type: string) => {
    switch (type) {
      case 'command':
        return '$ ';
      case 'success':
        return '';
      case 'error':
        return '';
      case 'info':
        return '';
      default:
        return '';
    }
  };

  return (
    <div className="relative max-w-2xl mx-auto w-full stagger animate-slide-up" style={{ '--a-delay': '0.1s' } as React.CSSProperties}>
      {/* Terminal Window */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="bg-gradient-to-b from-code-bg to-secondary-900 rounded-2xl shadow-2xl border border-white/10 overflow-hidden backdrop-blur-sm"
      >
        {/* Terminal Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-secondary-800/50 border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="flex gap-2">
              <div className="w-3 h-3 rounded-full bg-accent-red/80"></div>
              <div className="w-3 h-3 rounded-full bg-accent-yellow/80"></div>
              <div className="w-3 h-3 rounded-full bg-accent-green/80"></div>
            </div>
            <span className="text-white/70 text-sm font-mono">monk-cli</span>
          </div>
          <div className="text-white/50 text-xs font-mono">TreeQuest Terminal</div>
        </div>

        {/* Terminal Content */}
        <div className="p-4 sm:p-6 min-h-[350px] sm:min-h-[400px] bg-gradient-to-b from-secondary-900/90 to-code-bg">
          <div className="space-y-3">
            {/* Display completed lines */}
            <AnimatePresence>
              {displayedLines.map((line, index) => (
                <motion.div
                  key={line.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  className="flex"
                >
                  <span className={getLineStyle(line.type)}>
                    {getPromptSymbol(line.type)}{line.content}
                  </span>
                </motion.div>
              ))}
            </AnimatePresence>

            {/* Current typing line */}
            {currentLineIndex < terminalSequence.length && (
              <div className="flex">
                <span className={getLineStyle(terminalSequence[currentLineIndex].type)}>
                  {getPromptSymbol(terminalSequence[currentLineIndex].type)}
                  {terminalSequence[currentLineIndex].content.slice(0, currentCharIndex)}
                  {showCursor && isTyping && (
                    <motion.span
                      animate={{ opacity: [1, 0] }}
                      transition={{ duration: 0.5, repeat: Infinity }}
                      className="text-primary-400"
                    >
                      ▊
                    </motion.span>
                  )}
                </span>
              </div>
            )}
          </div>

          {/* Performance metrics overlay */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 8, duration: 0.6 }}
            className="absolute bottom-4 right-4 sm:bottom-6 sm:right-6"
          >
            <div className="bg-primary-500/10 backdrop-blur-md rounded-lg px-4 py-3 border border-primary-400/20">
              <div className="text-xs font-mono text-primary-300 mb-1">Live Performance</div>
              <div className="flex items-center gap-4 text-xs">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-accent-green rounded-full animate-pulse"></div>
                  <span className="text-white/80 font-mono">90.0/100</span>
                </div>
                <div className="h-3 w-px bg-white/20 glass glass-hover backdrop-blur-md ring-1 ring-white/10"></div>
                <div className="text-accent-green font-mono">+12.3 vs Cursor</div>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Floating elements around terminal */}
      <motion.div
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.5, duration: 0.5 }}
        className="absolute -top-4 -left-4 bg-accent-green/20 backdrop-blur-sm rounded-full p-3 border border-accent-green/30"
      >
        <div className="w-6 h-6 flex items-center justify-center">
          <span className="text-accent-green text-lg">⚡</span>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 2, duration: 0.5 }}
        className="absolute -bottom-4 -right-4 bg-primary-500/20 backdrop-blur-sm rounded-full p-3 border border-primary-400/30"
      >
        <div className="w-6 h-6 flex items-center justify-center">
          <span className="text-primary-400 text-lg">🚀</span>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 2.5, duration: 0.5 }}
        className="absolute top-1/2 -right-8 bg-accent-blue/20 backdrop-blur-sm rounded-full p-2 border border-accent-blue/30"
      >
        <div className="w-4 h-4 flex items-center justify-center">
          <span className="text-accent-blue text-sm">📊</span>
        </div>
      </motion.div>

      {/* Code syntax highlighting tooltip */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 3, duration: 0.6 }}
        className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-secondary-800/90 backdrop-blur-md rounded-lg px-3 py-2 border border-white/10"
      >
        <div className="text-xs text-white/70 font-mono whitespace-nowrap">
          Enterprise CLI with TreeQuest Orchestration
        </div>
        <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-2 h-2 bg-secondary-800 rotate-45 border-b border-r border-white/10"></div>
      </motion.div>
    </div>
  );
};

export default InteractiveCLI;