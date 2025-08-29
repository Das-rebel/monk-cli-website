'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { benchmarkTools, getPerformanceColor, TOOL_COLORS } from '../lib/benchmark-data';
import type { BenchmarkTool, PerformanceMetric } from '../types/benchmarks';

interface TooltipData {
  visible: boolean;
  x: number;
  y: number;
  content: {
    toolName: string;
    metricName: string;
    score: number;
    description: string;
  } | null;
}

const PerformanceChart: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('overall');
  const [tooltip, setTooltip] = useState<TooltipData>({ visible: false, x: 0, y: 0, content: null });
  const [animationKey, setAnimationKey] = useState(0);

  const categories = [
    { id: 'overall', name: 'Overall Score', description: 'Comprehensive performance rating' },
    { id: 'speed', name: 'Speed', description: 'Task execution velocity' },
    { id: 'accuracy', name: 'Accuracy', description: 'Code quality and correctness' },
    { id: 'features', name: 'Features', description: 'Feature richness and capabilities' },
    { id: 'cost', name: 'Cost Efficiency', description: 'Value for money' },
    { id: 'reliability', name: 'Reliability', description: 'System stability and uptime' }
  ];

  const getCurrentCategoryData = () => {
    if (selectedCategory === 'overall') {
      return benchmarkTools.map(tool => ({
        ...tool,
        currentScore: tool.overallScore,
        currentMetric: null as PerformanceMetric | null
      }));
    }

    return benchmarkTools.map(tool => {
      const metric = tool.metrics.find(m => m.category === selectedCategory);
      return {
        ...tool,
        currentScore: metric?.score || 0,
        currentMetric: metric || null
      };
    }).sort((a, b) => b.currentScore - a.currentScore);
  };

  const data = getCurrentCategoryData();
  const maxScore = 100;

  const handleBarHover = (event: React.MouseEvent, tool: BenchmarkTool & { currentScore: number; currentMetric: PerformanceMetric | null }) => {
    const rect = event.currentTarget.getBoundingClientRect();
    setTooltip({
      visible: true,
      x: rect.left + rect.width / 2,
      y: rect.top - 10,
      content: {
        toolName: tool.name,
        metricName: selectedCategory === 'overall' ? 'Overall Score' : tool.currentMetric?.name || 'Unknown',
        score: tool.currentScore,
        description: selectedCategory === 'overall' 
          ? 'Weighted average of all performance metrics'
          : tool.currentMetric?.description || 'No description available'
      }
    });
  };

  const handleBarLeave = () => {
    setTooltip({ visible: false, x: 0, y: 0, content: null });
  };

  useEffect(() => {
    setAnimationKey(prev => prev + 1);
  }, [selectedCategory]);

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

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0
    }
  };

  const barVariants = {
    hidden: { width: 0 },
    visible: (score: number) => ({
      width: `${(score / maxScore) * 100}%`
    })
  };

  return (
    <div className="w-full max-w-6xl mx-auto p-6 bg-white rounded-2xl shadow-xl border border-gray-100">
      {/* Header */}
      <div className="mb-8">
        <motion.h2 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-3xl font-bold text-gray-900 mb-2"
        >
          Performance Comparison
        </motion.h2>
        <motion.p 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-gray-600 text-lg"
        >
          Professional benchmark results across multiple AI development tools
        </motion.p>
      
  {/* Animated Progress Bars */}
  <div className="space-y-4 mt-6 animate-fade-in gpu-accelerated" style={{ '--a-delay': '0.5s' } as React.CSSProperties}>
    <div className="progress-bar">
      <div className="progress-fill" style={{ width: '90%' }}>
        <span className="text-xs font-medium text-slate-200">Performance: 90%</span>
      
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
    </div>
    <div className="progress-bar">
      <div className="progress-fill" style={{ width: '85%' }}>
        <span className="text-xs font-medium text-slate-200">Efficiency: 85%</span>
      </div>
    </div>
  </div>
</div>

      {/* Category Selector */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="mb-8"
      >
        <div className="flex flex-wrap gap-2 p-1 bg-gray-100 rounded-lg">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
                selectedCategory === category.id
                  ? 'bg-white text-primary-600 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-white/50'
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>
        <p className="text-sm text-gray-500 mt-2">
          {categories.find(c => c.id === selectedCategory)?.description}
        </p>
      </motion.div>

      {/* Chart */}
      <motion.div
        key={animationKey}
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="space-y-4"
      >
        {data.map((tool, index) => {
          const barColor = TOOL_COLORS[tool.id as keyof typeof TOOL_COLORS] || '#64748B';
          const isTopPerformer = index === 0;
          
          return (
            <motion.div
              key={tool.id}
              variants={itemVariants}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className={`relative p-4 rounded-lg border transition-all duration-200 hover:shadow-md ${
                isTopPerformer 
                  ? 'bg-gradient-to-r from-primary-50 to-orange-50 border-primary-200' 
                  : 'bg-gray-50 border-gray-200'
              }`}
            >
              {isTopPerformer && (
                <div className="absolute -top-2 -right-2 bg-primary-500 text-white px-2 py-1 rounded-full text-xs font-bold">
                  #1
                </div>
              )}
              
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div 
                    className="w-4 h-4 rounded-full"
                    style={{ backgroundColor: barColor }}
                  />
                  <div>
                    <h3 className="font-semibold text-gray-900">{tool.name}</h3>
                    <p className="text-sm text-gray-500">v{tool.version}</p>
                  </div>
                </div>
                <div className="text-right">
                  <div className={`text-2xl font-bold ${getPerformanceColor(tool.currentScore)}`} style={{ color: getPerformanceColor(tool.currentScore) }}>
                    {tool.currentScore.toFixed(1)}
                  </div>
                  <div className="text-sm text-gray-500">/{maxScore}</div>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="relative">
                <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                  <motion.div
                    variants={barVariants}
                    initial="hidden"
                    animate="visible"
                    custom={tool.currentScore}
                    transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
                    className="h-full rounded-full relative"
                    style={{ backgroundColor: barColor }}
                    onMouseEnter={(e) => handleBarHover(e, tool)}
                    onMouseLeave={handleBarLeave}
                  >
                    {/* Gradient overlay for visual appeal */}
                    <div 
                      className="absolute inset-0 bg-gradient-to-r from-transparent to-white/20 rounded-full"
                    />
                  </motion.div>
                </div>
                
                {/* Score labels on bar */}
                <div 
                  className="absolute top-0 text-xs font-medium text-white mix-blend-difference px-2 py-0.5"
                  style={{ left: `${Math.min((tool.currentScore / maxScore) * 100 - 5, 90)}%` }}
                >
                  {tool.currentScore.toFixed(1)}
                </div>
              </div>

              {/* Additional Info */}
              <div className="mt-3 flex flex-wrap gap-2 text-xs">
                <span className={`px-2 py-1 rounded-full ${
                  tool.pricing.monthlyPrice === null 
                    ? 'bg-green-100 text-green-700' 
                    : 'bg-blue-100 text-blue-700'
                }`}>
                  {tool.pricing.priceDescription}
                </span>
                {isTopPerformer && (
                  <span className="px-2 py-1 rounded-full bg-primary-100 text-primary-700">
                    Best in Category
                  </span>
                )}
              </div>
            </motion.div>
          );
        })}
      </motion.div>

      {/* Methodology Note */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.5 }}
        className="mt-8 p-4 bg-gray-50 rounded-lg border border-gray-200"
      >
        <h4 className="font-semibold text-gray-900 mb-2">Methodology</h4>
        <p className="text-sm text-gray-600 leading-relaxed">
          Performance metrics are based on standardized testing across multiple scenarios including 
          code generation, task completion speed, accuracy assessment, and real-world usage patterns. 
          All tests were conducted in controlled environments with consistent hardware and network conditions.
        </p>
      </motion.div>

      {/* Tooltip */}
      {tooltip.visible && tooltip.content && (
        <div
          className="fixed z-50 px-3 py-2 text-sm bg-gray-900 text-white rounded-lg shadow-lg pointer-events-none transform -translate-x-1/2 -translate-y-full"
          style={{ 
            left: tooltip.x, 
            top: tooltip.y,
            maxWidth: '250px'
          }}
        >
          <div className="font-semibold">{tooltip.content.toolName}</div>
          <div className="text-gray-300">{tooltip.content.metricName}: {tooltip.content.score}/100</div>
          <div className="text-xs text-gray-400 mt-1">{tooltip.content.description}</div>
          {/* Tooltip arrow */}
          <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-l-transparent border-r-transparent border-t-gray-900" />
        </div>
      )}
    </div>
  );
};

export default PerformanceChart;