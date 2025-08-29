'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  UsersIcon,
  CodeBracketIcon,
  ChatBubbleLeftEllipsisIcon,
  StarIcon,
  TrophyIcon,
  FireIcon,
  ArrowTrendingUpIcon,
  HeartIcon
} from '@heroicons/react/24/outline';
import GitHubStats from './GitHubStats';
import DiscordWidget from './DiscordWidget';
import { CommunityMetrics } from '../types/community';
import { lionTheme } from '../styles/theme';

// Mock community metrics for combined stats
const MOCK_COMMUNITY_METRICS: CommunityMetrics = {
  github: {
    stars: 2547,
    forks: 312,
    contributors: 47,
    commits: 1834,
    issues: {
      open: 23,
      closed: 456
    },
    pullRequests: {
      open: 7,
      closed: 234,
      merged: 189
    },
    releases: 12,
    languages: {
      'Python': 78.5,
      'TypeScript': 15.2,
      'JavaScript': 4.1,
      'Shell': 1.8,
      'Other': 0.4
    },
    activity: {
      commitsLastMonth: 127,
      issuesLastMonth: 34,
      prsLastMonth: 18
    }
  },
  discord: {
    totalMembers: 1247,
    onlineMembers: 342,
    channels: 8,
    activeChannels: ['general', 'treequest-help', 'showcase', 'announcements'],
    recentJoins: 23
  },
  combined: {
    totalCommunitySize: 3794, // GitHub stars + Discord members
    activityScore: 92, // Based on recent activity across platforms
    healthScore: 96, // Overall community health metric
    trendingScore: 88 // Growth and engagement trend
  }
};

interface CommunityMetricCardProps {
  title: string;
  value: number | string;
  icon: React.ReactNode;
  description: string;
  color: string;
  trend?: {
    value: number;
    isPositive: boolean;
    timeframe: string;
  };
  delay?: number;
}

const CommunityMetricCard: React.FC<CommunityMetricCardProps> = ({
  title,
  value,
  icon,
  description,
  color,
  trend,
  delay = 0
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ 
        duration: 0.6, 
        delay,
        type: "spring",
        stiffness: 100
      }}
      whileHover={{ 
        scale: 1.03,
        boxShadow: `0 10px 25px -5px ${color}20`
      }}
      className="bg-white/90 backdrop-blur-sm border border-white/30 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 glass glass-hover animate-slide-up hover-lift transition-all duration-300 ease-out"
    >
      <div className="flex items-start justify-between mb-4">
        <div 
          className="p-3 rounded-xl"
          style={{ backgroundColor: `${color}15` }}
        >
          <div style={{ color }}>
            {icon}
          </div>
        </div>
        
        {trend && (
          <div className={`text-right ${
            trend.isPositive ? 'text-green-600' : 'text-red-600'
          }`}>
            <div className="flex items-center gap-1 text-sm font-medium">
              <span>{trend.isPositive ? '↗' : '↘'}</span>
              <span>{Math.abs(trend.value)}%</span>
            </div>
            <div className="text-xs text-gray-500">
              {trend.timeframe}
            </div>
          </div>
        )}
      </div>
      
      <div className="space-y-2">
        <h3 className="text-sm font-medium text-gray-600">
          {title}
        </h3>
        
        <div className="text-3xl font-bold" style={{ color }}>
          {typeof value === 'number' ? value.toLocaleString() : value}
        </div>
        
        <p className="text-sm text-gray-500 leading-relaxed">
          {description}
        </p>
      </div>
    </motion.div>
  );
};

interface CommunityStatsOverviewProps {
  metrics: CommunityMetrics;
  delay?: number;
}

const CommunityStatsOverview: React.FC<CommunityStatsOverviewProps> = ({ 
  metrics,
  delay = 0 
}) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      <CommunityMetricCard
        title="Total Community"
        value={metrics.combined.totalCommunitySize}
        icon={<UsersIcon className="w-6 h-6" />}
        description="Combined GitHub stargazers and Discord members"
        color={lionTheme.primary}
        trend={{ value: 15.2, isPositive: true, timeframe: 'this month' }}
        delay={delay}
      />
      
      <CommunityMetricCard
        title="Activity Score"
        value={`${metrics.combined.activityScore}/100`}
        icon={<FireIcon className="w-6 h-6" />}
        description="Community engagement and contribution activity"
        color="#EF4444"
        trend={{ value: 8.7, isPositive: true, timeframe: 'last 30 days' }}
        delay={delay + 0.1}
      />
      
      <CommunityMetricCard
        title="Health Score"
        value={`${metrics.combined.healthScore}/100`}
        icon={<HeartIcon className="w-6 h-6" />}
        description="Overall community health and growth metrics"
        color="#10B981"
        trend={{ value: 4.3, isPositive: true, timeframe: 'trending up' }}
        delay={delay + 0.2}
      />
      
      <CommunityMetricCard
        title="Trending Score"
        value={`${metrics.combined.trendingScore}/100`}
        icon={<ArrowTrendingUpIcon className="w-6 h-6" />}
        description="Growth momentum and viral potential"
        color="#8B5CF6"
        trend={{ value: 12.1, isPositive: true, timeframe: 'accelerating' }}
        delay={delay + 0.3}
      />
    </div>
  );
};

interface PlatformComparisonProps {
  metrics: CommunityMetrics;
  delay?: number;
}

const PlatformComparison: React.FC<PlatformComparisonProps> = ({ 
  metrics,
  delay = 0 
}) => {
  const platforms = [
    {
      name: 'GitHub',
      icon: <CodeBracketIcon className="w-6 h-6" />,
      members: metrics.github.stars,
      activity: metrics.github.activity.commitsLastMonth,
      color: '#333333',
      description: 'Developer community'
    },
    {
      name: 'Discord', 
      icon: <ChatBubbleLeftEllipsisIcon className="w-6 h-6" />,
      members: metrics.discord.totalMembers,
      activity: metrics.discord.onlineMembers,
      color: '#5865F2',
      description: 'Live chat community'
    }
  ];
  
  const maxMembers = Math.max(...platforms.map(p => p.members));
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay }}
      className="bg-white/90 backdrop-blur-sm border border-white/30 rounded-2xl p-6 shadow-lg glass glass-hover animate-slide-up hover-lift"
    >
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 rounded-xl bg-primary-50">
          <TrophyIcon className="w-5 h-5 text-primary-600" />
        </div>
        <h3 className="text-lg font-bold text-gray-900">
          Platform Comparison
        </h3>
      </div>
      
      <div className="space-y-6">
        {platforms.map((platform, index) => {
          const percentage = (platform.members / maxMembers) * 100;
          
          return (
            <motion.div
              key={platform.name}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: delay + (index * 0.1) }}
              className="space-y-3"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div style={{ color: platform.color }}>
                    {platform.icon}
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900">
                      {platform.name}
                    </div>
                    <div className="text-sm text-gray-500">
                      {platform.description}
                    </div>
                  </div>
                </div>
                
                <div className="text-right">
                  <div className="text-xl font-bold text-gray-900">
                    {platform.members.toLocaleString()}
                  </div>
                  <div className="text-sm text-gray-500">
                    {platform.activity} active
                  </div>
                </div>
              </div>
              
              {/* Progress bar */}
              <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${percentage}%` }}
                  transition={{ 
                    duration: 1.5, 
                    delay: delay + 0.5 + (index * 0.2),
                    ease: "easeOut"
                  }}
                  className="h-full rounded-full"
                  style={{ backgroundColor: platform.color }}
                />
              </div>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
};

interface CommunityHubProps {
  className?: string;
  showDetailedStats?: boolean;
  refreshInterval?: number;
}

const CommunityHub: React.FC<CommunityHubProps> = ({ 
  className = '',
  showDetailedStats = true,
  refreshInterval = 5 * 60 * 1000 // 5 minutes
}) => {
  const [metrics, setMetrics] = useState<CommunityMetrics>(MOCK_COMMUNITY_METRICS);
  const [, setLoading] = useState(false);
  const [lastUpdated, setLastUpdated] = useState<Date>(new Date());

  useEffect(() => {
    // In a real implementation, you would fetch combined metrics from both APIs
    const fetchCommunityMetrics = async () => {
      setLoading(true);
      try {
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1000));
        setMetrics(MOCK_COMMUNITY_METRICS);
        setLastUpdated(new Date());
      } catch (error) {
        console.error('Failed to fetch community metrics:', error);
      } finally {
        setLoading(false);
      }
    };

    const interval = setInterval(fetchCommunityMetrics, refreshInterval);
    return () => clearInterval(interval);
  }, [refreshInterval]);

  return (
    <div className={`space-y-12 ${className}`}>
      {/* Hero Section */}
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center space-y-6"
      >
        <div className="inline-flex items-center gap-3 px-6 py-3 bg-white/20 backdrop-blur-sm rounded-full border border-white/30 glass glass-hover animate-slide-up hover-lift">
          <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse" />
          <span className="text-white font-medium">
            Community Active: {metrics.discord.onlineMembers} online now
          </span>
        </div>
        
        <div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-4">
            Join the
            <span className="block text-gradient-primary bg-gradient-to-r from-primary-300 to-primary-100 bg-clip-text text-transparent">
              MONK Community
            </span>
          </h2>
          <p className="text-xl text-white/80 max-w-3xl mx-auto leading-relaxed">
            Connect with developers worldwide using MONK CLI&apos;s TreeQuest orchestration. 
            Share knowledge, get help, and contribute to the future of AI development.
          </p>
        </div>
      </motion.div>

      {/* Community Overview Stats */}
      <section>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-center mb-8"
        >
          <h3 className="text-2xl font-bold text-white mb-2">
            Community at a Glance
          </h3>
          <p className="text-white/70">
            Real-time metrics across all our community platforms
          </p>
        </motion.div>
        
        <CommunityStatsOverview metrics={metrics} delay={0.4} />
      </section>

      {/* Platform Comparison */}
      <section className="grid lg:grid-cols-3 gap-8 items-start">
        <div className="lg:col-span-1">
          <PlatformComparison metrics={metrics} delay={0.6} />
        </div>
        
        <div className="lg:col-span-2">
          <DiscordWidget 
            className="h-full" 
            refreshInterval={refreshInterval} 
          />
        </div>
      </section>

      {/* Detailed GitHub Stats */}
      {showDetailedStats && (
        <section>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="text-center mb-8"
          >
            <h3 className="text-2xl font-bold text-white mb-2">
              Open Source Development
            </h3>
            <p className="text-white/70">
              Transparent development with community contributions
            </p>
          </motion.div>
          
          <GitHubStats 
            owner="monk-cli"
            repo="monk"
            refreshInterval={refreshInterval}
          />
        </section>
      )}

      {/* Call to Action */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 1.0 }}
        className="text-center space-y-6"
      >
        <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 border border-white/20 glass glass-hover animate-slide-up hover-lift">
          <h3 className="text-3xl font-bold text-white mb-4">
            Ready to Join the Revolution?
          </h3>
          <p className="text-white/80 text-lg mb-6 max-w-2xl mx-auto">
            Be part of the community that&apos;s reshaping AI development workflows. 
            Whether you&apos;re a seasoned developer or just getting started, there&apos;s a place for you.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-gradient-primary text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transition-all duration-300 ease-out"
            >
              <div className="flex items-center gap-2">
                <StarIcon className="w-5 h-5" />
                <span>Star on GitHub</span>
              </div>
            </motion.button>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-white/20 backdrop-blur-sm text-white font-semibold rounded-xl border border-white/30 hover:bg-white/30 transition-all duration-300 glass glass-hover animate-slide-up hover-lift transition-all duration-300 ease-out"
            >
              <div className="flex items-center gap-2">
                <ChatBubbleLeftEllipsisIcon className="w-5 h-5" />
                <span>Join Discord</span>
              </div>
            </motion.button>
          </div>
        </div>
        
        <div className="text-white/60 text-sm">
          Last updated: {lastUpdated.toLocaleString()}
        </div>
      </motion.section>
    </div>
  );
};

export default CommunityHub;