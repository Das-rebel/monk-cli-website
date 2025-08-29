'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  StarIcon, 
  ChatBubbleLeftRightIcon, 
  DocumentDuplicateIcon,
  CheckIcon,
  ArrowTopRightOnSquareIcon,
  UsersIcon,
  CodeBracketIcon
} from '@heroicons/react/24/outline';

const CallToAction: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const [githubStars, setGithubStars] = useState(1247);
  const [discordMembers, setDiscordMembers] = useState(890);

  // Simulate real-time updates for demo purposes
  useEffect(() => {
    const interval = setInterval(() => {
      // Simulate occasional star increases
      if (Math.random() > 0.7) {
        setGithubStars(prev => prev + 1);
      }
      // Simulate occasional member increases
      if (Math.random() > 0.8) {
        setDiscordMembers(prev => prev + 1);
      }
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const installCommand = "npx monk-cli@latest init";

  const copyInstallCommand = async () => {
    try {
      await navigator.clipboard.writeText(installCommand);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  const buttonVariants = {
    hover: { 
      scale: 1.02, 
      boxShadow: "0 20px 25px -5px rgb(255 107 53 / 0.2), 0 8px 10px -6px rgb(255 107 53 / 0.2)" 
    },
    tap: { scale: 0.98 }
  };

  const iconVariants = {
    hover: { rotate: [0, -10, 10, -5, 5, 0], transition: { duration: 0.5 } }
  };

  return (
    <div className="space-y-6">
      {/* Primary Actions */}
      <div className="flex flex-col sm:flex-row gap-4">
        {/* GitHub Star Button */}
        <motion.a
          href="https://github.com/monk-cli/monk"
          target="_blank"
          rel="noopener noreferrer"
          variants={buttonVariants}
          whileHover="hover"
          whileTap="tap"
          className="group relative inline-flex items-center justify-center px-6 py-3 bg-gradient-primary hover:bg-gradient-primary-reverse text-white font-semibold rounded-xl shadow-orange transition-all duration-300 overflow-hidden transition-all duration-300 ease-out"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-primary-400 to-primary-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300 transition-all duration-300 ease-out" />
          
          <div className="relative flex items-center gap-3">
            <motion.div variants={iconVariants}>
              <StarIcon className="w-5 h-5" />
            </motion.div>
            <span>Star on GitHub</span>
            <div className="flex items-center gap-1 px-2 py-1 bg-white/20 rounded-full text-xs glass glass-hover animate-slide-up hover-lift">
              <span>{githubStars.toLocaleString()}</span>
              <motion.span
                key={githubStars}
                initial={{ scale: 1.2, color: '#FFE8E0' }}
                animate={{ scale: 1, color: '#FFFFFF' }}
                transition={{ duration: 0.3 }}
              >
                ★
              </motion.span>
            </div>
            <ArrowTopRightOnSquareIcon className="w-4 h-4 opacity-60 group-hover:opacity-100 transition-opacity transition-all duration-300 ease-out" />
          </div>
        </motion.a>

        {/* Discord Join Button */}
        <motion.a
          href="https://discord.gg/monk-cli"
          target="_blank"
          rel="noopener noreferrer"
          variants={buttonVariants}
          whileHover="hover"
          whileTap="tap"
          className="group relative inline-flex items-center justify-center px-6 py-3 bg-white/10 hover:bg-white/20 text-white font-semibold rounded-xl backdrop-blur-sm border border-white/20 hover:border-white/30 transition-all duration-300 glass glass-hover animate-slide-up hover-lift transition-all duration-300 ease-out"
        >
          <div className="flex items-center gap-3">
            <motion.div variants={iconVariants}>
              <ChatBubbleLeftRightIcon className="w-5 h-5" />
            </motion.div>
            <span>Join Discord</span>
            <div className="flex items-center gap-1 px-2 py-1 bg-accent-blue/20 rounded-full text-xs">
              <div className="w-2 h-2 bg-accent-green rounded-full animate-pulse" />
              <span>{discordMembers}</span>
            </div>
            <ArrowTopRightOnSquareIcon className="w-4 h-4 opacity-60 group-hover:opacity-100 transition-opacity transition-all duration-300 ease-out" />
          </div>
        </motion.a>
      </div>

      {/* Install Command */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.5 }}
        className="bg-code-bg/50 backdrop-blur-sm rounded-xl p-4 border border-white/10"
      >
        <div className="flex items-center justify-between">
          <div className="flex-1">
            <div className="text-xs text-white/60 mb-1 font-mono">Quick Install</div>
            <div className="flex items-center gap-3">
              <span className="text-primary-300 font-mono text-sm">$</span>
              <code className="text-code-text font-mono text-sm flex-1">{installCommand}</code>
            </div>
          </div>
          
          <motion.button
            onClick={copyInstallCommand}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="ml-4 p-2 bg-primary-500/20 hover:bg-primary-500/30 rounded-lg border border-primary-400/30 hover:border-primary-400/50 transition-all duration-200 group transition-all duration-300 ease-out"
          >
            <AnimatePresence mode="wait">
              {copied ? (
                <motion.div
                  key="check"
                  initial={{ scale: 0, rotate: 180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  exit={{ scale: 0, rotate: -180 }}
                  transition={{ duration: 0.2 }}
                >
                  <CheckIcon className="w-4 h-4 text-accent-green" />
                </motion.div>
              ) : (
                <motion.div
                  key="copy"
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  exit={{ scale: 0, rotate: 180 }}
                  transition={{ duration: 0.2 }}
                >
                  <DocumentDuplicateIcon className="w-4 h-4 text-primary-300 group-hover:text-primary-200 transition-colors transition-all duration-300 ease-out" />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.button>
        </div>

        {/* Installation hint */}
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          transition={{ delay: 0.5, duration: 0.4 }}
          className="mt-3 pt-3 border-t border-white/10"
        >
          <div className="text-xs text-white/50 font-mono">
            ✨ Installs in seconds • Works with Node.js 18+ • Cross-platform compatible
          </div>
        </motion.div>
      </motion.div>

      {/* Social Proof Section */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.5 }}
        className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6"
      >
        {/* GitHub Activity */}
        <div className="bg-white/5 backdrop-blur-sm rounded-lg p-4 border border-white/10 text-center glass glass-hover animate-slide-up hover-lift">
          <div className="flex items-center justify-center mb-2">
            <CodeBracketIcon className="w-5 h-5 text-primary-400" />
          </div>
          <div className="text-xl font-bold text-white mb-1">{githubStars.toLocaleString()}</div>
          <div className="text-xs text-white/60">GitHub Stars</div>
        </div>

        {/* Community Size */}
        <div className="bg-white/5 backdrop-blur-sm rounded-lg p-4 border border-white/10 text-center glass glass-hover animate-slide-up hover-lift">
          <div className="flex items-center justify-center mb-2">
            <UsersIcon className="w-5 h-5 text-accent-blue" />
          </div>
          <div className="text-xl font-bold text-white mb-1">{discordMembers}</div>
          <div className="text-xs text-white/60">Discord Members</div>
        </div>

        {/* Performance Score */}
        <div className="bg-white/5 backdrop-blur-sm rounded-lg p-4 border border-white/10 text-center glass glass-hover animate-slide-up hover-lift">
          <div className="flex items-center justify-center mb-2">
            <div className="w-5 h-5 bg-accent-green rounded-full flex items-center justify-center">
              <span className="text-xs font-bold text-white">✓</span>
            </div>
          </div>
          <div className="text-xl font-bold text-white mb-1">90.0</div>
          <div className="text-xs text-white/60">Performance Score</div>
        </div>
      </motion.div>

      {/* Trust Indicators */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6, duration: 0.5 }}
        className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 text-xs text-white/50 pt-4"
      >
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 bg-accent-green rounded-full animate-pulse" />
          <span>Enterprise Ready</span>
        </div>
        <div className="h-3 w-px bg-white/20 glass glass-hover animate-slide-up hover-lift" />
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 bg-primary-400 rounded-full" />
          <span>Open Source</span>
        </div>
        <div className="h-3 w-px bg-white/20 glass glass-hover animate-slide-up hover-lift" />
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 bg-accent-blue rounded-full" />
          <span>MIT License</span>
        </div>
      </motion.div>
    </div>
  );
};

export default CallToAction;