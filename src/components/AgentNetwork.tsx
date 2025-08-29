'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AGENT_TYPES } from '../lib/treequest-simulation';

interface AgentNode {
  id: string;
  name: string;
  icon: string;
  position: { x: number; y: number };
  connections: string[];
  status: 'active' | 'busy' | 'idle';
  specialty: string;
  performance: number;
  currentTask?: string;
}

interface Connection {
  from: string;
  to: string;
  data: number;
  type: 'request' | 'response' | 'coordination';
}

interface AgentNetworkProps {
  orchestrationData?: any;
  className?: string;
}

const AgentNetwork: React.FC<AgentNetworkProps> = ({ orchestrationData, className = '' }) => {
  const [selectedAgent, setSelectedAgent] = useState<string | null>(null);
  const [connections, setConnections] = useState<Connection[]>([]);
  const [dataFlow, setDataFlow] = useState<{ [key: string]: number }>({});
  const svgRef = useRef<SVGSVGElement>(null);

  // Generate network nodes based on agent types
  const generateNetworkNodes = (): AgentNode[] => {
    const centerX = 400;
    const centerY = 300;
    const radius = 200;
    
    const agents = Object.entries(AGENT_TYPES).map(([key, agent], index) => {
      const angle = (index * 2 * Math.PI) / Object.keys(AGENT_TYPES).length;
      const x = centerX + Math.cos(angle) * radius;
      const y = centerY + Math.sin(angle) * radius;
      
      return {
        id: key,
        name: agent.name,
        icon: agent.icon,
        position: { x, y },
        connections: [], // Will be populated based on task flow
        status: ['active', 'busy', 'idle'][Math.floor(Math.random() * 3)] as 'active' | 'busy' | 'idle',
        specialty: agent.specialty,
        performance: Math.round(Math.random() * 25) + 75,
        currentTask: Math.random() > 0.5 ? agent.capabilities[Math.floor(Math.random() * agent.capabilities.length)] : undefined
      };
    });

    // Add central orchestrator
    agents.push({
      id: 'orchestrator',
      name: 'Central Orchestrator',
      icon: '🧠',
      position: { x: centerX, y: centerY },
      connections: agents.map(a => a.id),
      status: 'active',
      specialty: 'Task Routing & Coordination',
      performance: 98,
      currentTask: 'Coordinating multi-agent workflow'
    });

    return agents;
  };

  const [nodes, setNodes] = useState<AgentNode[]>(() => generateNetworkNodes());

  // Generate random connections and data flow
  useEffect(() => {
    const generateConnections = () => {
      const newConnections: Connection[] = [];
      const newDataFlow: { [key: string]: number } = {};

      // Each agent connects to orchestrator
      nodes.forEach(node => {
        if (node.id !== 'orchestrator') {
          const connectionId = `${node.id}-orchestrator`;
          newConnections.push({
            from: node.id,
            to: 'orchestrator',
            data: Math.random() * 100,
            type: Math.random() > 0.5 ? 'request' : 'response'
          });
          newDataFlow[connectionId] = Math.random() * 10 + 1;
        }
      });

      // Add some inter-agent connections for collaborative tasks
      const collaborativeConnections = [
        ['code-specialist', 'test-specialist'],
        ['research-specialist', 'documentation-specialist'],
        ['analysis-specialist', 'optimization-specialist'],
        ['ui-specialist', 'accessibility-specialist']
      ];

      collaborativeConnections.forEach(([from, to]) => {
        if (Math.random() > 0.3) { // 70% chance of connection
          const connectionId = `${from}-${to}`;
          newConnections.push({
            from,
            to,
            data: Math.random() * 50,
            type: 'coordination'
          });
          newDataFlow[connectionId] = Math.random() * 5 + 0.5;
        }
      });

      setConnections(newConnections);
      setDataFlow(newDataFlow);
    };

    generateConnections();
    const interval = setInterval(generateConnections, 3000);
    return () => clearInterval(interval);
  }, [nodes]);

  // Update agent statuses periodically
  useEffect(() => {
    const updateStatuses = () => {
      setNodes(prevNodes => 
        prevNodes.map(node => ({
          ...node,
          status: ['active', 'busy', 'idle'][Math.floor(Math.random() * 3)] as 'active' | 'busy' | 'idle',
          performance: Math.max(60, Math.min(100, node.performance + (Math.random() - 0.5) * 10)),
          currentTask: Math.random() > 0.3 ? 
            AGENT_TYPES[node.id as keyof typeof AGENT_TYPES]?.capabilities[Math.floor(Math.random() * (AGENT_TYPES[node.id as keyof typeof AGENT_TYPES]?.capabilities.length || 1))] || node.currentTask
            : undefined
        }))
      );
    };

    const interval = setInterval(updateStatuses, 4000);
    return () => clearInterval(interval);
  }, []);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return '#10B981'; // green
      case 'busy': return '#F59E0B'; // yellow
      case 'idle': return '#6B7280'; // gray
      default: return '#6B7280';
    }
  };

  const getConnectionPath = (from: AgentNode, to: AgentNode) => {
    const dx = to.position.x - from.position.x;
    const dy = to.position.y - from.position.y;
    const dr = Math.sqrt(dx * dx + dy * dy);
    
    return `M${from.position.x},${from.position.y}A${dr},${dr} 0 0,1 ${to.position.x},${to.position.y}`;
  };

  const selectedAgentData = selectedAgent ? nodes.find(n => n.id === selectedAgent) : null;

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
            🕸️
          </div>
          <h2 className="text-3xl font-bold text-secondary-900">Agent Network Visualization</h2>
        </motion.div>
        <p className="text-lg text-secondary-600 max-w-3xl mx-auto">
          Real-time view of TreeQuest agent coordination and data flow patterns
        </p>
      </div>

      {/* Network Visualization */}
      <div className="relative bg-white rounded-2xl border border-secondary-200 p-8 shadow-sm overflow-hidden">
        {/* Background Grid */}
        <div className="absolute inset-0 opacity-5">
          <svg width="100%" height="100%">
            <defs>
              <pattern id="grid" width="50" height="50" patternUnits="userSpaceOnUse">
                <path d="M 50 0 L 0 0 0 50" fill="none" stroke="#000" strokeWidth="1"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div>

        <svg
          ref={svgRef}
          width="800"
          height="600"
          className="mx-auto border border-secondary-100 rounded-lg bg-gradient-subtle"
          viewBox="0 0 800 600"
        >
          {/* Connection Lines */}
          {connections.map((connection, index) => {
            const fromNode = nodes.find(n => n.id === connection.from);
            const toNode = nodes.find(n => n.id === connection.to);
            
            if (!fromNode || !toNode) return null;
            
            const opacity = dataFlow[`${connection.from}-${connection.to}`] || 0.3;
            const strokeWidth = Math.max(1, (dataFlow[`${connection.from}-${connection.to}`] || 1) / 2);
            
            return (
              <g key={`${connection.from}-${connection.to}-${index}`}>
                <motion.path
                  d={getConnectionPath(fromNode, toNode)}
                  stroke={connection.type === 'coordination' ? '#8B5CF6' : '#FF6B35'}
                  strokeWidth={strokeWidth}
                  fill="none"
                  opacity={opacity}
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1, delay: index * 0.1 }}
                />
                
                {/* Animated data flow */}
                <motion.circle
                  r="3"
                  fill={connection.type === 'coordination' ? '#8B5CF6' : '#FF6B35'}
                  initial={{ offsetDistance: '0%' }}
                  animate={{ offsetDistance: '100%' }}
                  transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                >
                  <animateMotion dur="2s" repeatCount="indefinite">
                    <mpath href={`#path-${connection.from}-${connection.to}`} />
                  </animateMotion>
                </motion.circle>
              </g>
            );
          })}

          {/* Agent Nodes */}
          {nodes.map((node, index) => (
            <g key={node.id}>
              {/* Node Circle */}
              <motion.circle
                cx={node.position.x}
                cy={node.position.y}
                r={node.id === 'orchestrator' ? 40 : 30}
                fill={node.id === 'orchestrator' ? '#FF6B35' : '#FFFFFF'}
                stroke={getStatusColor(node.status)}
                strokeWidth="3"
                className="cursor-pointer"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: index * 0.1, duration: 0.5, type: 'spring' }}
                onClick={() => setSelectedAgent(selectedAgent === node.id ? null : node.id)}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              />
              
              {/* Node Icon */}
              <text
                x={node.position.x}
                y={node.position.y + 5}
                textAnchor="middle"
                className="pointer-events-none text-lg fill-current"
                fill={node.id === 'orchestrator' ? '#FFFFFF' : '#1F2937'}
              >
                {node.icon}
              </text>
              
              {/* Node Label */}
              <text
                x={node.position.x}
                y={node.position.y + (node.id === 'orchestrator' ? 60 : 50)}
                textAnchor="middle"
                className="pointer-events-none text-xs font-medium fill-secondary-700"
                fontSize="12"
              >
                {node.name}
              </text>
              
              {/* Status Indicator */}
              <motion.circle
                cx={node.position.x + (node.id === 'orchestrator' ? 25 : 20)}
                cy={node.position.y - (node.id === 'orchestrator' ? 25 : 20)}
                r="6"
                fill={getStatusColor(node.status)}
                initial={{ scale: 0 }}
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            </g>
          ))}
        </svg>

        {/* Legend */}
        <div className="mt-6 flex justify-center gap-8 text-sm">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-green-500 rounded-full"></div>
            <span className="text-secondary-600">Active</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
            <span className="text-secondary-600">Busy</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-gray-500 rounded-full"></div>
            <span className="text-secondary-600">Idle</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-px bg-primary-500"></div>
            <span className="text-secondary-600">Task Flow</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-px bg-purple-500"></div>
            <span className="text-secondary-600">Coordination</span>
          </div>
        </div>
      </div>

      {/* Agent Details Panel */}
      <AnimatePresence>
        {selectedAgentData && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="bg-gradient-subtle p-8 rounded-2xl border border-primary-200"
          >
            <div className="flex items-start justify-between mb-6">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-white rounded-xl flex items-center justify-center text-3xl shadow-sm border border-secondary-200">
                  {selectedAgentData.icon}
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-secondary-900">{selectedAgentData.name}</h3>
                  <p className="text-secondary-600">{selectedAgentData.specialty}</p>
                </div>
              </div>
              
              <button
                onClick={() => setSelectedAgent(null)}
                className="text-secondary-400 hover:text-secondary-600 text-xl"
              >
                ✕
              </button>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {/* Status */}
              <div className="bg-white p-4 rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <div 
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: getStatusColor(selectedAgentData.status) }}
                  />
                  <span className="font-semibold text-secondary-900">Status</span>
                </div>
                <p className="text-secondary-600 capitalize">{selectedAgentData.status}</p>
              </div>

              {/* Performance */}
              <div className="bg-white p-4 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-semibold text-secondary-900">Performance</span>
                  <span className="text-primary-600 font-bold">{selectedAgentData.performance}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <motion.div
                    className="h-2 bg-gradient-primary rounded-full"
                    initial={{ width: 0 }}
                    animate={{ width: `${selectedAgentData.performance}%` }}
                    transition={{ duration: 1 }}
                  />
                </div>
              </div>

              {/* Current Task */}
              <div className="bg-white p-4 rounded-lg">
                <span className="font-semibold text-secondary-900 block mb-2">Current Task</span>
                <p className="text-secondary-600 text-sm">
                  {selectedAgentData.currentTask || 'No active task'}
                </p>
              </div>
            </div>

            {/* Capabilities */}
            {selectedAgentData.id !== 'orchestrator' && AGENT_TYPES[selectedAgentData.id as keyof typeof AGENT_TYPES] && (
              <div className="mt-6">
                <h4 className="font-semibold text-secondary-900 mb-3">Capabilities</h4>
                <div className="flex flex-wrap gap-2">
                  {AGENT_TYPES[selectedAgentData.id as keyof typeof AGENT_TYPES].capabilities.map((capability, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-white text-secondary-700 text-sm rounded-full border border-primary-200"
                    >
                      {capability}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Network Statistics */}
      <div className="grid md:grid-cols-4 gap-6">
        {[
          { label: 'Total Agents', value: nodes.length, icon: '🤖', color: 'blue' },
          { label: 'Active Connections', value: connections.length, icon: '🔗', color: 'green' },
          { label: 'Data Throughput', value: `${Object.values(dataFlow).reduce((a, b) => a + b, 0).toFixed(1)} MB/s`, icon: '📊', color: 'primary' },
          { label: 'Network Efficiency', value: '94.2%', icon: '⚡', color: 'purple' }
        ].map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white p-6 rounded-xl border border-secondary-200 text-center shadow-sm"
          >
            <div className="text-3xl mb-2">{stat.icon}</div>
            <div className={`text-2xl font-bold text-${stat.color}-600 mb-1`}>
              {stat.value}
            </div>
            <div className="text-sm text-secondary-600">{stat.label}</div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default AgentNetwork;