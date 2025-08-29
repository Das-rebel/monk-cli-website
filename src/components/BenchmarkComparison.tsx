'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  benchmarkTools, 
  costEfficiencyMetrics, 
  treeQuestHighlights,
  getPerformanceColor,
  TOOL_COLORS 
} from '../lib/benchmark-data';

interface AnimatedProgressBarProps {
  score: number;
  maxScore: number;
  color: string;
  delay?: number;
  showValue?: boolean;
}

const AnimatedProgressBar: React.FC<AnimatedProgressBarProps> = ({ 
  score, 
  maxScore, 
  color, 
  delay = 0, 
  showValue = true 
}) => {
  const percentage = (score / maxScore) * 100;
  
  return (
    <div className="relative w-full bg-gray-200 rounded-full h-3 overflow-hidden">
      <motion.div
        initial={{ width: 0 }}
        animate={{ width: `${percentage}%` }}
        transition={{ duration: 1.2, delay, ease: 'easeOut' }}
        className="h-full rounded-full relative"
        style={{ backgroundColor: color }}
      >
        {/* Shine effect */}
        <motion.div
          initial={{ x: '-100%' }}
          animate={{ x: '200%' }}
          transition={{ duration: 1.5, delay: delay + 0.5, ease: 'easeInOut' }}
          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
        />
      </motion.div>
      {showValue && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: delay + 0.8, duration: 0.3 }}
          className="absolute right-2 top-1/2 transform -translate-y-1/2 text-xs font-bold text-white mix-blend-difference"
        >
          {score.toFixed(1)}
        </motion.div>
      )}
    
  {/* Animated Performance Indicators */}
  <div className="mt-6 space-y-4 animate-fade-in gpu-accelerated" style={{ '--a-delay': '0.4s' } as React.CSSProperties}>
    <div className="progress-bar">
      <div className="progress-fill" style={{ width: '92%' }}>
        <span className="text-xs font-medium text-slate-200">TreeQuest Speed: 92%</span>
      </div>
    </div>
    <div className="progress-bar">
      <div className="progress-fill" style={{ width: '88%' }}>
        <span className="text-xs font-medium text-slate-200">Code Quality: 88%</span>
      </div>
    </div>
  </div>
</div>
  );
};

const BenchmarkComparison: React.FC = () => {
  const [selectedTool, setSelectedTool] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'overview' | 'details' | 'treequest'>('overview');
  const [animateCards, setAnimateCards] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setAnimateCards(true), 500);
    return () => clearTimeout(timer);
  }, []);

  const sortedTools = [...benchmarkTools].sort((a, b) => b.overallScore - a.overallScore);
  const topPerformer = sortedTools[0];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        duration: 0.3
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1
    }
  };

  const TabContent = () => {
    switch (activeTab) {
      case 'overview':
        return (
          <motion.div
            key="overview"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {sortedTools.map((tool, index) => {
              const isTopPerformer = index === 0;
              const toolColor = TOOL_COLORS[tool.id as keyof typeof TOOL_COLORS] || '#64748B';
              
              return (
                <motion.div
                  key={tool.id}
                  variants={cardVariants}
                  transition={{ duration: 0.6, ease: "easeOut" }}
                  className={`relative p-6 rounded-2xl border transition-all duration-300 cursor-pointer hover:shadow-lg ${
                    isTopPerformer
                      ? 'bg-gradient-to-br from-primary-50 to-orange-50 border-primary-200 shadow-lg'
                      : 'bg-white border-gray-200 hover:border-gray-300'
                  } ${selectedTool === tool.id ? 'ring-2 ring-primary-500' : ''}`}
                  onClick={() => setSelectedTool(selectedTool === tool.id ? null : tool.id)}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {/* Top Performer Badge */}
                  {isTopPerformer && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.8, duration: 0.4, type: 'spring' }}
                      className="absolute -top-3 -right-3 bg-gradient-to-r from-primary-500 to-orange-500 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg"
                    >
                      🏆 #1
                    </motion.div>
                  )}

                  {/* Tool Header */}
                  <div className="flex items-center gap-3 mb-4">
                    <div 
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: toolColor }}
                    />
                    <div>
                      <h3 className="font-bold text-gray-900 text-lg">{tool.name}</h3>
                      <p className="text-sm text-gray-500">v{tool.version}</p>
                    </div>
                  </div>

                  {/* Overall Score */}
                  <div className="mb-4">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm font-medium text-gray-600">Overall Score</span>
                      <span className={`text-2xl font-bold`} style={{ color: getPerformanceColor(tool.overallScore) }}>
                        {tool.overallScore.toFixed(1)}
                      </span>
                    </div>
                    <AnimatedProgressBar
                      score={tool.overallScore}
                      maxScore={100}
                      color={toolColor}
                      delay={index * 0.2}
                      showValue={false}
                    />
                  </div>

                  {/* Key Metrics */}
                  <div className="space-y-3">
                    {tool.metrics.slice(0, 3).map((metric, metricIndex) => (
                      <div key={metric.id}>
                        <div className="flex justify-between text-sm mb-1">
                          <span className="text-gray-600">{metric.name}</span>
                          <span className="font-semibold" style={{ color: getPerformanceColor(metric.score) }}>
                            {metric.score}
                          </span>
                        </div>
                        <AnimatedProgressBar
                          score={metric.score}
                          maxScore={100}
                          color={getPerformanceColor(metric.score)}
                          delay={(index * 0.2) + (metricIndex * 0.1) + 0.5}
                          showValue={false}
                        />
                      </div>
                    ))}
                  </div>

                  {/* Pricing */}
                  <div className="mt-4 pt-4 border-t border-gray-200">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Pricing</span>
                      <span className={`text-sm font-semibold px-2 py-1 rounded-full ${
                        tool.pricing.monthlyPrice === null 
                          ? 'bg-green-100 text-green-700' 
                          : 'bg-blue-100 text-blue-700'
                      }`}>
                        {tool.pricing.monthlyPrice === null ? 'Free' : `$${tool.pricing.monthlyPrice}/mo`}
                      </span>
                    </div>
                  </div>

                  {/* Expanded Details */}
                  <AnimatePresence>
                    {selectedTool === tool.id && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                        className="mt-4 pt-4 border-t border-gray-200"
                      >
                        <div className="space-y-3">
                          <div>
                            <h4 className="font-semibold text-gray-900 mb-2">Key Features</h4>
                            <ul className="text-sm text-gray-600 space-y-1">
                              {tool.features.slice(0, 4).map((feature, idx) => (
                                <li key={idx} className="flex items-center gap-2">
                                  <div className="w-1 h-1 bg-primary-500 rounded-full" />
                                  {feature}
                                </li>
                              ))}
                            </ul>
                          </div>
                          
                          {tool.strengths.length > 0 && (
                            <div>
                              <h4 className="font-semibold text-gray-900 mb-2">Strengths</h4>
                              <div className="flex flex-wrap gap-1">
                                {tool.strengths.slice(0, 2).map((strength, idx) => (
                                  <span key={idx} className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full">
                                    {strength}
                                  </span>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </motion.div>
        );

      case 'details':
        return (
          <motion.div
            key="details"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            className="space-y-8"
          >
            {/* Cost Efficiency Analysis */}
            <div className="bg-white p-6 rounded-2xl border border-gray-200">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Cost Efficiency Analysis</h3>
              <div className="grid md:grid-cols-2 gap-6">
                {costEfficiencyMetrics.map((metric) => {
                  const tool = benchmarkTools.find(t => t.id === metric.toolId);
                  if (!tool) return null;
                  
                  return (
                    <div key={metric.toolId} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div>
                        <div className="font-semibold text-gray-900">{tool.name}</div>
                        <div className="text-sm text-gray-600">
                          {metric.monthlyPrice ? `$${metric.monthlyPrice}/mo` : 'Free'}
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-lg font-bold text-primary-600">
                          {metric.costEfficiencyRatio.toFixed(1)}
                        </div>
                        <div className="text-xs text-gray-500">Value Score</div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Detailed Metrics Comparison */}
            <div className="bg-white p-6 rounded-2xl border border-gray-200">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Detailed Metrics</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="text-left py-3 font-semibold text-gray-900">Tool</th>
                      <th className="text-center py-3 font-semibold text-gray-900">Speed</th>
                      <th className="text-center py-3 font-semibold text-gray-900">Accuracy</th>
                      <th className="text-center py-3 font-semibold text-gray-900">Features</th>
                      <th className="text-center py-3 font-semibold text-gray-900">Cost</th>
                      <th className="text-center py-3 font-semibold text-gray-900">Reliability</th>
                      <th className="text-center py-3 font-semibold text-gray-900">Overall</th>
                    </tr>
                  </thead>
                  <tbody>
                    {sortedTools.map((tool, index) => (
                      <motion.tr
                        key={tool.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1, duration: 0.3 }}
                        className="border-b border-gray-100 hover:bg-gray-50"
                      >
                        <td className="py-3 font-medium text-gray-900">{tool.name}</td>
                        {tool.metrics.map(metric => (
                          <td key={metric.id} className="text-center py-3">
                            <span 
                              className="font-semibold"
                              style={{ color: getPerformanceColor(metric.score) }}
                            >
                              {metric.score}
                            </span>
                          </td>
                        ))}
                        <td className="text-center py-3">
                          <span 
                            className="font-bold text-lg"
                            style={{ color: getPerformanceColor(tool.overallScore) }}
                          >
                            {tool.overallScore.toFixed(1)}
                          </span>
                        </td>
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </motion.div>
        );

      case 'treequest':
        return (
          <motion.div
            key="treequest"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            className="space-y-8"
          >
            {/* TreeQuest Highlights */}
            <div className="bg-gradient-to-br from-primary-50 to-orange-50 p-8 rounded-2xl border border-primary-200">
              <div className="text-center mb-8">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.5, type: 'spring' }}
                  className="inline-flex items-center gap-3 mb-4"
                >
                  <div className="w-12 h-12 bg-primary-500 rounded-full flex items-center justify-center text-white text-2xl">
                    🚀
                  </div>
                  <h2 className="text-3xl font-bold text-gray-900">TreeQuest Advantages</h2>
                </motion.div>
                <p className="text-lg text-gray-600">
                  Discover what makes MONK CLI the superior choice for enterprise development
                </p>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {treeQuestHighlights.map((highlight, index) => (
                  <motion.div
                    key={highlight.feature}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1, duration: 0.5 }}
                    className="bg-white p-6 rounded-lg shadow-sm border border-primary-100"
                  >
                    <div className="text-3xl mb-3">{highlight.icon}</div>
                    <h4 className="font-bold text-gray-900 mb-2">{highlight.feature}</h4>
                    <p className="text-sm text-gray-600 mb-3">{highlight.description}</p>
                    <div className="text-xs font-semibold text-primary-600 bg-primary-100 px-2 py-1 rounded-full inline-block">
                      {highlight.advantage}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Performance Advantage */}
            <div className="bg-white p-6 rounded-2xl border border-gray-200">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Performance Advantage</h3>
              <div className="space-y-4">
                {sortedTools.slice(1).map((tool) => {
                  const advantage = topPerformer.overallScore - tool.overallScore;
                  return (
                    <div key={tool.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div className="font-medium text-gray-900">vs {tool.name}</div>
                      <div className="flex items-center gap-2">
                        <span className="text-green-600 font-bold">+{advantage.toFixed(1)} points</span>
                        <span className="text-sm text-gray-500">better</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="w-full max-w-7xl mx-auto p-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center mb-12"
      >
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
          AI Development Tools
          <span className="block text-primary-600">Benchmark Comparison</span>
        </h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
          Comprehensive performance analysis of leading AI-powered development tools, 
          featuring <span className="font-semibold text-primary-600">MONK CLI&apos;s TreeQuest orchestration platform</span>
        </p>
      </motion.div>

      {/* Tab Navigation */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.5 }}
        className="flex justify-center mb-8"
      >
        <div className="inline-flex p-1 bg-gray-100 rounded-lg">
          {[
            { id: 'overview', name: 'Overview', icon: '📊' },
            { id: 'details', name: 'Detailed Analysis', icon: '🔍' },
            { id: 'treequest', name: 'TreeQuest Edge', icon: '🚀' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as 'overview' | 'details' | 'treequest')}
              className={`flex items-center gap-2 px-6 py-3 rounded-md font-medium transition-all duration-200 ${
                activeTab === tab.id
                  ? 'bg-white text-primary-600 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <span>{tab.icon}</span>
              {tab.name}
            </button>
          ))}
        </div>
      </motion.div>

      {/* Tab Content */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate={animateCards ? "visible" : "hidden"}
      >
        <AnimatePresence mode="wait">
          <TabContent />
        </AnimatePresence>
      </motion.div>

      {/* Footer Note */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.5 }}
        className="mt-12 text-center text-sm text-gray-500"
      >
        <p>
          Benchmark results updated as of {new Date().toLocaleDateString()}. 
          Methodology available in our{' '}
          <a href="#" className="text-primary-600 hover:underline">technical documentation</a>.
        </p>
      </motion.div>
    </div>
  );
};

export default BenchmarkComparison;