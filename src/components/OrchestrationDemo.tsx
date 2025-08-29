'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ORCHESTRATION_SCENARIOS, AGENT_TYPES } from '../lib/treequest-simulation';

interface OrchestrationDemoProps {
  onRunDemo: (scenario: string, complexity: 'small' | 'medium' | 'large') => void;
  isSimulating: boolean;
  orchestrationData: any;
  className?: string;
}

const OrchestrationDemo: React.FC<OrchestrationDemoProps> = ({
  onRunDemo,
  isSimulating,
  orchestrationData,
  className = ''
}) => {
  const [selectedScenario, setSelectedScenario] = useState<string>('web-application-development');
  const [selectedComplexity, setSelectedComplexity] = useState<'small' | 'medium' | 'large'>('medium');
  const [demoStep, setDemoStep] = useState(0);
  const [showResults, setShowResults] = useState(false);

  useEffect(() => {
    if (orchestrationData && !isSimulating) {
      setShowResults(true);
      setDemoStep(0);
    }
  }, [orchestrationData, isSimulating]);

  const runSelectedDemo = () => {
    setShowResults(false);
    setDemoStep(0);
    onRunDemo(selectedScenario, selectedComplexity);
  };

  const complexityMetrics = {
    small: { agents: '3-5', duration: '2-5 min', tasks: '5-10' },
    medium: { agents: '6-10', duration: '5-15 min', tasks: '15-25' },
    large: { agents: '10+', duration: '15-45 min', tasks: '30+' }
  };

  const DemoStepVisualization = () => {
    if (!orchestrationData || !showResults) return null;

    const steps = [
      {
        title: 'Task Analysis',
        description: 'Analyzing requirements and breaking down into sub-tasks',
        icon: '🔍',
        agents: ['analysis-specialist'],
        duration: '30s'
      },
      {
        title: 'Agent Assignment',
        description: 'Routing tasks to specialized agents based on capabilities',
        icon: '🎯',
        agents: ['orchestrator'],
        duration: '15s'
      },
      {
        title: 'Parallel Execution',
        description: 'Multiple agents working simultaneously on different aspects',
        icon: '⚡',
        agents: orchestrationData.agents.slice(0, 4).map((a: any) => a.type),
        duration: '2-5 min'
      },
      {
        title: 'Quality Assurance',
        description: 'Validation and testing of outputs',
        icon: '✅',
        agents: ['test-specialist', 'quality-specialist'],
        duration: '45s'
      },
      {
        title: 'Integration',
        description: 'Combining results and final optimization',
        icon: '🔄',
        agents: ['orchestrator'],
        duration: '30s'
      }
    ];

    return (
      <div className="space-y-6">
        <h3 className="text-xl font-bold text-secondary-900 mb-4">Orchestration Workflow</h3>
        
        <div className="space-y-4">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.2 }}
              className={`flex items-center gap-4 p-4 rounded-lg border-2 transition-all duration-500 ${
                index <= demoStep 
                  ? 'bg-primary-50 border-primary-200' 
                  : 'bg-white border-secondary-200'
              }`}
            >
              {/* Step Number & Icon */}
              <div className={`flex items-center justify-center w-12 h-12 rounded-full text-xl font-bold ${
                index <= demoStep 
                  ? 'bg-primary-500 text-white' 
                  : 'bg-secondary-200 text-secondary-600'
              }`}>
                {index < demoStep ? '✓' : step.icon}
              </div>
              
              {/* Step Details */}
              <div className="flex-1">
                <div className="flex items-center justify-between mb-1">
                  <h4 className="font-semibold text-secondary-900">{step.title}</h4>
                  <span className="text-sm text-secondary-600">{step.duration}</span>
                </div>
                <p className="text-secondary-600 text-sm mb-2">{step.description}</p>
                
                {/* Active Agents */}
                <div className="flex flex-wrap gap-2">
                  {step.agents.map((agentType, agentIndex) => {
                    const agent = AGENT_TYPES[agentType as keyof typeof AGENT_TYPES];
                    if (!agent) return null;
                    
                    return (
                      <div
                        key={agentIndex}
                        className={`flex items-center gap-1 px-2 py-1 rounded-full text-xs ${
                          index <= demoStep
                            ? 'bg-primary-100 text-primary-700'
                            : 'bg-secondary-100 text-secondary-600'
                        }`}
                      >
                        <span>{agent.icon}</span>
                        <span>{agent.name}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
              
              {/* Progress Animation */}
              {index === demoStep && (
                <motion.div
                  className="w-3 h-3 bg-primary-500 rounded-full"
                  animate={{ scale: [1, 1.5, 1] }}
                  transition={{ duration: 1, repeat: Infinity }}
                />
              )}
            </motion.div>
          ))}
        </div>

        {/* Auto-advance demo steps */}
        {showResults && demoStep < steps.length - 1 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center"
          >
            <button
              onClick={() => setDemoStep(prev => Math.min(prev + 1, steps.length - 1))}
              className="btn-primary px-6 py-2"
            >
              Next Step
            </button>
          </motion.div>
        )}
      </div>
    );
  };

  const ResultsSection = () => {
    if (!orchestrationData || !showResults) return null;

    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-6"
      >
        <h3 className="text-xl font-bold text-secondary-900">Orchestration Results</h3>
        
        {/* Performance Metrics */}
        <div className="grid md:grid-cols-3 gap-4">
          <div className="bg-green-50 p-4 rounded-lg border border-green-200">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-2xl">⚡</span>
              <span className="font-semibold text-green-900">Execution Time</span>
            </div>
            <div className="text-2xl font-bold text-green-700">
              {orchestrationData.performance.executionTime}ms
            </div>
            <div className="text-sm text-green-600">
              {orchestrationData.performance.improvement}% faster than sequential
            </div>
          </div>
          
          <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-2xl">🎯</span>
              <span className="font-semibold text-blue-900">Efficiency Score</span>
            </div>
            <div className="text-2xl font-bold text-blue-700">
              {orchestrationData.performance.efficiency}%
            </div>
            <div className="text-sm text-blue-600">
              Resource utilization optimized
            </div>
          </div>
          
          <div className="bg-purple-50 p-4 rounded-lg border border-purple-200">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-2xl">🤖</span>
              <span className="font-semibold text-purple-900">Agents Used</span>
            </div>
            <div className="text-2xl font-bold text-purple-700">
              {orchestrationData.agents.length}
            </div>
            <div className="text-sm text-purple-600">
              Parallel coordination achieved
            </div>
          </div>
        </div>

        {/* Agent Performance Breakdown */}
        <div className="bg-white p-6 rounded-lg border border-secondary-200 glass glass-hover backdrop-blur-md ring-1 ring-white/10">
          <h4 className="font-semibold text-secondary-900 mb-4">Agent Performance Breakdown</h4>
          <div className="space-y-3">
            {orchestrationData.agents.map((agent: any, index: number) => (
              <div key={index} className="flex items-center justify-between p-3 bg-secondary-50 rounded-lg">
                <div className="flex items-center gap-3">
                  <span className="text-xl">{AGENT_TYPES[agent.type as keyof typeof AGENT_TYPES]?.icon}</span>
                  <div>
                    <div className="font-medium text-secondary-900">
                      {AGENT_TYPES[agent.type as keyof typeof AGENT_TYPES]?.name}
                    </div>
                    <div className="text-sm text-secondary-600">{agent.task}</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-bold text-primary-600">{agent.performance}%</div>
                  <div className="text-xs text-secondary-500">{agent.duration}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Task Completion Summary */}
        <div className="bg-gradient-subtle p-6 rounded-lg border border-primary-200">
          <h4 className="font-semibold text-secondary-900 mb-4">Task Completion Summary</h4>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h5 className="font-medium text-secondary-900 mb-2">Completed Tasks</h5>
              <ul className="space-y-1 text-sm text-secondary-700">
                {orchestrationData.tasks.completed.map((task: string, index: number) => (
                  <li key={index} className="flex items-center gap-2">
                    <span className="text-green-500">✓</span>
                    {task}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h5 className="font-medium text-secondary-900 mb-2">Optimization Recommendations</h5>
              <ul className="space-y-1 text-sm text-secondary-700">
                {orchestrationData.recommendations.map((rec: string, index: number) => (
                  <li key={index} className="flex items-center gap-2">
                    <span className="text-blue-500">💡</span>
                    {rec}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </motion.div>
    );
  };

  return (
    <div className={`${className} space-y-8`}>
      {/* Header */}
      <div className="text-center">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-3 mb-4"
        >
          <div className="w-12 h-12 bg-gradient-primary rounded-xl flex items-center justify-center text-white text-2xl">
            🚀
          </div>
          <h2 className="text-3xl font-bold text-secondary-900">Live Orchestration Demo</h2>
        </motion.div>
        <p className="text-lg text-secondary-600 max-w-3xl mx-auto stagger animate-slide-up" style={{ '--a-delay': '0.1s' } as React.CSSProperties}>
          Experience TreeQuest orchestration in action with real-time agent coordination
        </p>
      </div>

      {/* Demo Controls */}
      <div className="bg-white p-8 rounded-2xl border border-secondary-200 shadow-sm glass glass-hover backdrop-blur-md ring-1 ring-white/10">
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Scenario Selection */}
          <div>
            <h3 className="text-xl font-semibold text-secondary-900 mb-4">Select Scenario</h3>
            <div className="space-y-3">
              {Object.entries(ORCHESTRATION_SCENARIOS).map(([key, scenario]) => (
                <label
                  key={key}
                  className={`flex items-start gap-3 p-4 rounded-lg border-2 cursor-pointer transition-all ${
                    selectedScenario === key
                      ? 'border-primary-500 bg-primary-50'
                      : 'border-secondary-200 hover:border-secondary-300'
                  }`}
                >
                  <input
                    type="radio"
                    name="scenario"
                    value={key}
                    checked={selectedScenario === key}
                    onChange={(e) => setSelectedScenario(e.target.value)}
                    className="mt-1"
                  />
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xl">{scenario.icon}</span>
                      <span className="font-semibold text-secondary-900">{scenario.name}</span>
                    </div>
                    <p className="text-sm text-secondary-600">{scenario.description}</p>
                    <div className="flex flex-wrap gap-1 mt-2">
                      {scenario.agentTypes.slice(0, 3).map((type, index) => (
                        <span
                          key={index}
                          className="text-xs bg-primary-100 text-primary-700 px-2 py-1 rounded-full"
                        >
                          {AGENT_TYPES[type as keyof typeof AGENT_TYPES]?.name}
                        </span>
                      ))}
                      {scenario.agentTypes.length > 3 && (
                        <span className="text-xs text-secondary-500">
                          +{scenario.agentTypes.length - 3} more
                        </span>
                      )}
                    </div>
                  </div>
                </label>
              ))}
            </div>
          </div>

          {/* Complexity Selection */}
          <div>
            <h3 className="text-xl font-semibold text-secondary-900 mb-4">Complexity Level</h3>
            <div className="space-y-3">
              {(['small', 'medium', 'large'] as const).map((complexity) => (
                <label
                  key={complexity}
                  className={`flex items-center gap-3 p-4 rounded-lg border-2 cursor-pointer transition-all ${
                    selectedComplexity === complexity
                      ? 'border-primary-500 bg-primary-50'
                      : 'border-secondary-200 hover:border-secondary-300'
                  }`}
                >
                  <input
                    type="radio"
                    name="complexity"
                    value={complexity}
                    checked={selectedComplexity === complexity}
                    onChange={(e) => setSelectedComplexity(e.target.value as 'small' | 'medium' | 'large')}
                  />
                  <div className="flex-1">
                    <div className="font-semibold text-secondary-900 capitalize mb-1">
                      {complexity}
                    </div>
                    <div className="grid grid-cols-3 gap-4 text-sm text-secondary-600">
                      <div>
                        <div className="font-medium">Agents</div>
                        <div>{complexityMetrics[complexity].agents}</div>
                      </div>
                      <div>
                        <div className="font-medium">Duration</div>
                        <div>{complexityMetrics[complexity].duration}</div>
                      </div>
                      <div>
                        <div className="font-medium">Tasks</div>
                        <div>{complexityMetrics[complexity].tasks}</div>
                      </div>
                    </div>
                  </div>
                </label>
              ))}
            </div>

            {/* Run Demo Button */}
            <motion.button
              onClick={runSelectedDemo}
              disabled={isSimulating}
              className={`w-full mt-6 btn-primary text-lg py-4 ${
                isSimulating ? 'opacity-50 cursor-not-allowed' : ''
              }`}
              whileHover={!isSimulating ? { scale: 1.02 } : {}}
              whileTap={!isSimulating ? { scale: 0.98 } : {}}
            >
              {isSimulating ? (
                <span className="flex items-center justify-center gap-2">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                    className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
                  />
                  Orchestrating...
                </span>
              ) : (
                'Run Orchestration Demo'
              )}
            </motion.button>
          </div>
        </div>
      </div>

      {/* Demo Visualization */}
      <AnimatePresence>
        {(isSimulating || showResults) && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="bg-white p-8 rounded-2xl border border-secondary-200 shadow-sm glass glass-hover backdrop-blur-md ring-1 ring-white/10"
          >
            {isSimulating ? (
              <div className="text-center space-y-6">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                  className="w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center text-white text-2xl mx-auto"
                >
                  🌲
                </motion.div>
                <div>
                  <h3 className="text-xl font-semibold text-secondary-900 mb-2">
                    TreeQuest Orchestration in Progress
                  </h3>
                  <p className="text-secondary-600">
                    Coordinating {complexityMetrics[selectedComplexity].agents} specialized agents...
                  </p>
                </div>
                
                {/* Simulated Progress */}
                <div className="max-w-md mx-auto stagger animate-slide-up" style={{ '--a-delay': '0.1s' } as React.CSSProperties}>
                  <div className="flex justify-between text-sm text-secondary-600 mb-2">
                    <span>Analyzing & Routing</span>
                    <span>Processing...</span>
                  </div>
                  <div className="w-full bg-secondary-200 rounded-full h-2">
                    <motion.div
                      className="h-2 bg-gradient-primary rounded-full"
                      initial={{ width: 0 }}
                      animate={{ width: "75%" }}
                      transition={{ duration: 1.5 }}
                    />
                  </div>
                </div>
              </div>
            ) : (
              <div className="grid lg:grid-cols-2 gap-8">
                <DemoStepVisualization />
                <ResultsSection />
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Before/After Comparison */}
      {showResults && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-subtle p-8 rounded-2xl border border-primary-200"
        >
          <h3 className="text-2xl font-bold text-secondary-900 text-center mb-8">
            TreeQuest vs Traditional Approach
          </h3>
          
          <div className="grid md:grid-cols-2 gap-8">
            {/* Traditional Approach */}
            <div className="bg-white p-6 rounded-xl border border-secondary-200 glass glass-hover backdrop-blur-md ring-1 ring-white/10">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-secondary-500 rounded-xl flex items-center justify-center text-white">
                  🐌
                </div>
                <h4 className="text-xl font-semibold text-secondary-900">Traditional Sequential</h4>
              </div>
              
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-secondary-600">Execution Time</span>
                  <span className="font-semibold text-red-600">
                    {Math.round(orchestrationData.performance.executionTime * (1 + orchestrationData.performance.improvement / 100))}ms
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-secondary-600">Resource Usage</span>
                  <span className="font-semibold text-red-600">High</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-secondary-600">Scalability</span>
                  <span className="font-semibold text-red-600">Limited</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-secondary-600">Error Recovery</span>
                  <span className="font-semibold text-red-600">Manual</span>
                </div>
              </div>
            </div>

            {/* TreeQuest Approach */}
            <div className="bg-white p-6 rounded-xl border border-primary-200 ring-2 ring-primary-500 glass glass-hover backdrop-blur-md ring-1 ring-white/10">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-gradient-primary rounded-xl flex items-center justify-center text-white">
                  🚀
                </div>
                <h4 className="text-xl font-semibold text-secondary-900">TreeQuest Orchestration</h4>
              </div>
              
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-secondary-600">Execution Time</span>
                  <span className="font-semibold text-green-600">
                    {orchestrationData.performance.executionTime}ms
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-secondary-600">Resource Usage</span>
                  <span className="font-semibold text-green-600">Optimized</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-secondary-600">Scalability</span>
                  <span className="font-semibold text-green-600">Infinite</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-secondary-600">Error Recovery</span>
                  <span className="font-semibold text-green-600">Automatic</span>
                </div>
              </div>
              
              <div className="mt-4 pt-4 border-t border-primary-200">
                <div className="text-center">
                  <span className="text-2xl font-bold text-green-600">
                    {orchestrationData.performance.improvement}% Faster
                  </span>
                  <div className="text-sm text-secondary-600">Performance Improvement</div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default OrchestrationDemo;