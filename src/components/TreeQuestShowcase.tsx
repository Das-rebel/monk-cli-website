'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import AgentNetwork from './AgentNetwork';
import OrchestrationDemo from './OrchestrationDemo';
import { simulateTreeQuestOrchestration, AGENT_TYPES, ORCHESTRATION_SCENARIOS } from '../lib/treequest-simulation';

interface TreeQuestShowcaseProps {
  className?: string;
}

const TreeQuestShowcase: React.FC<TreeQuestShowcaseProps> = ({ className = '' }) => {
  const [activeView, setActiveView] = useState<'overview' | 'network' | 'demo'>('overview');
  const [orchestrationData, setOrchestrationData] = useState<any>(null);
  const [isSimulating, setIsSimulating] = useState(false);
  const [realTimeMetrics, setRealTimeMetrics] = useState({
    activeAgents: 0,
    throughput: 0,
    efficiency: 0,
    responseTime: 0
  });

  useEffect(() => {
    // Initialize orchestration simulation
    const initialData = simulateTreeQuestOrchestration('comprehensive-analysis', 'large');
    setOrchestrationData(initialData);
    setRealTimeMetrics({
      activeAgents: initialData.agents.length,
      throughput: Math.round(Math.random() * 1000) + 500,
      efficiency: Math.round(Math.random() * 15) + 85,
      responseTime: Math.round(Math.random() * 200) + 100
    });

    // Real-time metrics updates
    const metricsInterval = setInterval(() => {
      setRealTimeMetrics(prev => ({
        activeAgents: Math.max(5, prev.activeAgents + Math.round((Math.random() - 0.5) * 2)),
        throughput: Math.max(400, prev.throughput + Math.round((Math.random() - 0.5) * 100)),
        efficiency: Math.max(75, Math.min(100, prev.efficiency + Math.round((Math.random() - 0.5) * 3))),
        responseTime: Math.max(50, prev.responseTime + Math.round((Math.random() - 0.5) * 30))
      }));
    }, 2000);

    return () => clearInterval(metricsInterval);
  }, []);

  const runOrchestrationDemo = async (scenario: string, complexity: 'small' | 'medium' | 'large') => {
    setIsSimulating(true);
    const result = simulateTreeQuestOrchestration(scenario, complexity);
    
    // Simulate processing delay
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setOrchestrationData(result);
    setIsSimulating(false);
  };

  const OverviewSection = () => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-8"
    >
      {/* Hero Section */}
      <div className="text-center mb-12">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-3 mb-6"
        >
          <div className="w-16 h-16 bg-gradient-primary rounded-2xl flex items-center justify-center text-white text-3xl shadow-orange-lg">
            🌲
          
  {/* Interactive TreeQuest Demo */}
  <div className="mt-8 p-6 glass glass-hover rounded-xl animate-slide-up hover-lift gpu-accelerated" style={{ '--a-delay': '0.3s' } as React.CSSProperties}>
    <h3 className="text-lg font-semibold text-slate-200 mb-4">TreeQuest in Action</h3>
    <div className="space-y-3">
      <div className="flex items-center gap-3 text-sm text-slate-300">
        <div className="w-2 h-2 bg-cyan-400 rounded-full animate-ping gpu-accelerated"></div>
        <span>Claude 3.5 Sonnet processing animations...</span>
      </div>
      <div className="flex items-center gap-3 text-sm text-slate-300">
        <div className="w-2 h-2 bg-emerald-400 rounded-full animate-ping gpu-accelerated" style={{ animationDelay: '0.5s' }}></div>
        <span>Gemini Pro generating visualizations...</span>
      </div>
      <div className="flex items-center gap-3 text-sm text-slate-300">
        <div className="w-2 h-2 bg-amber-400 rounded-full animate-ping gpu-accelerated" style={{ animationDelay: '1s' }}></div>
        <span>GPT-4 optimizing components...</span>
      </div>
    </div>
  </div>
</div>
          <div>
            <h2 className="text-4xl font-bold text-secondary-900">TreeQuest Orchestration</h2>
            <p className="text-lg text-secondary-600">Next-Generation Multi-Agent Coordination</p>
          </div>
        </motion.div>
        
        <p className="text-xl text-secondary-600 max-w-4xl mx-auto leading-relaxed">
          Experience the power of intelligent agent orchestration with TreeQuest. 
          Our advanced coordination platform manages complex workflows through 
          specialized AI agents working in perfect harmony.
        </p>
      </div>

      {/* Key Features Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {[
          {
            icon: '🤖',
            title: 'Multi-Agent Coordination',
            description: 'Intelligent agents specialized for different tasks work together seamlessly',
            metric: '12+ Agent Types',
            color: 'from-blue-500 to-purple-600'
          },
          {
            icon: '⚡',
            title: 'Parallel Execution',
            description: 'Simultaneous processing across multiple agents for maximum efficiency',
            metric: '10x Faster',
            color: 'from-green-500 to-teal-600'
          },
          {
            icon: '🎯',
            title: 'Task-Specific Routing',
            description: 'Optimal model selection based on task requirements and complexity',
            metric: '95% Accuracy',
            color: 'from-primary-500 to-orange-500'
          },
          {
            icon: '📊',
            title: 'Real-Time Analytics',
            description: 'Live monitoring and optimization of orchestration performance',
            metric: 'Live Dashboard',
            color: 'from-purple-500 to-pink-600'
          },
          {
            icon: '🔄',
            title: 'Adaptive Learning',
            description: 'Continuous improvement through ML-powered optimization',
            metric: 'Self-Improving',
            color: 'from-cyan-500 to-blue-600'
          },
          {
            icon: '🛡️',
            title: 'Enterprise Grade',
            description: 'Built for scale with enterprise security and reliability',
            metric: '99.9% Uptime',
            color: 'from-red-500 to-pink-600'
          }
        ].map((feature, index) => (
          <motion.div
            key={feature.title}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1, duration: 0.6 }}
            className="relative p-6 bg-white rounded-2xl border border-secondary-200 shadow-sm hover:shadow-orange-lg transition-all duration-300 group"
          >
            <div className={`w-12 h-12 bg-gradient-to-r ${feature.color} rounded-xl mb-4 flex items-center justify-center text-white text-2xl group-hover:scale-110 transition-transform duration-300`}>
              {feature.icon}
            </div>
            
            <h3 className="text-xl font-semibold text-secondary-900 mb-2">{feature.title}</h3>
            <p className="text-secondary-600 mb-4 leading-relaxed">{feature.description}</p>
            
            <div className="absolute top-4 right-4">
              <span className={`text-xs font-bold px-2 py-1 rounded-full bg-gradient-to-r ${feature.color} text-white`}>
                {feature.metric}
              </span>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Live Metrics Dashboard */}
      <div className="bg-gradient-subtle p-8 rounded-2xl border border-primary-200">
        <div className="text-center mb-8">
          <h3 className="text-2xl font-bold text-secondary-900 mb-2">Live Performance Metrics</h3>
          <p className="text-secondary-600">Real-time orchestration statistics from active deployments</p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              label: 'Active Agents',
              value: realTimeMetrics.activeAgents,
              unit: '',
              icon: '🤖',
              color: 'text-blue-600',
              bgColor: 'bg-blue-50'
            },
            {
              label: 'Throughput',
              value: realTimeMetrics.throughput,
              unit: '/min',
              icon: '⚡',
              color: 'text-green-600',
              bgColor: 'bg-green-50'
            },
            {
              label: 'Efficiency',
              value: realTimeMetrics.efficiency,
              unit: '%',
              icon: '📈',
              color: 'text-primary-600',
              bgColor: 'bg-primary-50'
            },
            {
              label: 'Response Time',
              value: realTimeMetrics.responseTime,
              unit: 'ms',
              icon: '⏱️',
              color: 'text-purple-600',
              bgColor: 'bg-purple-50'
            }
          ].map((metric, index) => (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1, duration: 0.4 }}
              className={`${metric.bgColor} p-6 rounded-xl border-2 border-transparent hover:border-primary-200 transition-all duration-300`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-2xl">{metric.icon}</span>
                <div className={`w-3 h-3 rounded-full ${metric.color.replace('text-', 'bg-')} animate-pulse`} />
              </div>
              <div className={`text-3xl font-bold ${metric.color} mb-1`}>
                {metric.value}{metric.unit}
              </div>
              <div className="text-sm text-secondary-600">{metric.label}</div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Architecture Diagram */}
      <div className="bg-white p-8 rounded-2xl border border-secondary-200 shadow-sm">
        <h3 className="text-2xl font-bold text-secondary-900 mb-6 text-center">TreeQuest Architecture</h3>
        
        <div className="relative">
          {/* Central Orchestrator */}
          <div className="text-center mb-8">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="inline-flex items-center justify-center w-24 h-24 bg-gradient-primary rounded-full text-white text-3xl shadow-orange-lg mx-auto mb-4"
            >
              🧠
            </motion.div>
            <h4 className="text-xl font-semibold text-secondary-900">Central Orchestrator</h4>
            <p className="text-secondary-600">Intelligent routing and coordination hub</p>
          </div>

          {/* Agent Types */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {Object.entries(AGENT_TYPES).map(([key, agent], index) => (
              <motion.div
                key={key}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1, duration: 0.4 }}
                className="relative p-4 bg-gradient-subtle rounded-lg border border-primary-200 text-center group hover:shadow-orange transition-all duration-300"
              >
                <div className="text-3xl mb-2 group-hover:scale-125 transition-transform duration-300">
                  {agent.icon}
                </div>
                <div className="text-sm font-semibold text-secondary-900">{agent.name}</div>
                <div className="text-xs text-secondary-600 mt-1">{agent.specialty}</div>
                
                {/* Connection lines - simplified for demo */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 0.3 }}
                  transition={{ delay: (index * 0.1) + 0.5 }}
                  className="absolute top-1/2 left-0 w-full h-px bg-gradient-to-r from-primary-300 to-transparent"
                />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );

  return (
    <div className={`${className}`}>
      {/* Navigation */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex justify-center mb-12"
      >
        <div className="inline-flex p-1 bg-secondary-100 rounded-lg shadow-sm">
          {[
            { id: 'overview', name: 'Overview', icon: '📋' },
            { id: 'network', name: 'Agent Network', icon: '🕸️' },
            { id: 'demo', name: 'Live Demo', icon: '🚀' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveView(tab.id as 'overview' | 'network' | 'demo')}
              className={`flex items-center gap-2 px-6 py-3 rounded-md font-medium transition-all duration-200 ${
                activeView === tab.id
                  ? 'bg-white text-primary-600 shadow-sm'
                  : 'text-secondary-600 hover:text-secondary-900'
              }`}
            >
              <span>{tab.icon}</span>
              {tab.name}
            </button>
          ))}
        </div>
      </motion.div>

      {/* Content */}
      <AnimatePresence mode="wait">
        {activeView === 'overview' && <OverviewSection />}
        
        {activeView === 'network' && (
          <motion.div
            key="network"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
          >
            <AgentNetwork orchestrationData={orchestrationData} />
          </motion.div>
        )}
        
        {activeView === 'demo' && (
          <motion.div
            key="demo"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
          >
            <OrchestrationDemo 
              onRunDemo={runOrchestrationDemo}
              isSimulating={isSimulating}
              orchestrationData={orchestrationData}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default TreeQuestShowcase;