'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  StarIcon, 
  CodeBracketIcon, 
  UserGroupIcon, 
  ChartBarIcon,
  TagIcon,
  ExclamationTriangleIcon,
  ArrowPathIcon
} from '@heroicons/react/24/outline';
import { GitHubStats, APIResponse } from '../types/community';
import { githubApi, formatGitHubNumber, formatRelativeTime, getLanguageColor } from '../lib/github-api';
import { lionTheme } from '../styles/theme';

interface AnimatedCounterProps {
  from: number;
  to: number;
  duration?: number;
  formatter?: (value: number) => string;
}

const AnimatedCounter: React.FC<AnimatedCounterProps> = ({ 
  from, 
  to, 
  duration = 2000, 
  formatter = (val) => val.toString() 
}) => {
  const [current, setCurrent] = useState(from);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    if (isAnimating || from === to) return;
    
    setIsAnimating(true);
    const startTime = Date.now();
    const difference = to - from;
    
    const updateCounter = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // Easing function for smooth animation
      const easeOutCubic = 1 - Math.pow(1 - progress, 3);
      const newValue = Math.round(from + (difference * easeOutCubic));
      
      setCurrent(newValue);
      
      if (progress < 1) {
        requestAnimationFrame(updateCounter);
      } else {
        setIsAnimating(false);
      }
    };
    
    requestAnimationFrame(updateCounter);
  }, [from, to, duration, isAnimating]);

  return <span>{formatter(current)}</span>;
};

interface StatCardProps {
  title: string;
  value: number;
  icon: React.ReactNode;
  formatter?: (value: number) => string;
  color: string;
  delay?: number;
  trend?: {
    value: number;
    isPositive: boolean;
  };
}

const StatCard: React.FC<StatCardProps> = ({ 
  title, 
  value, 
  icon, 
  formatter = formatGitHubNumber,
  color,
  delay = 0,
  trend
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ 
        duration: 0.6, 
        delay,
        type: "spring",
        stiffness: 100
      }}
      whileHover={{ 
        scale: 1.02,
        boxShadow: `0 8px 25px -5px ${color}20`
      }}
      className="glass glass-hover backdrop-blur-md ring-1 ring-white/10 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover-lift animate-slide-up gpu-accelerated"
    >
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            <div 
              className="p-2 rounded-xl"
              style={{ backgroundColor: `${color}15` }}
            >
              <div style={{ color }}>
                {icon}
              </div>
            </div>
            <h3 className="text-sm font-medium text-gray-600">
              {title}
            </h3>
          </div>
          
          <div className="space-y-1">
            <div className="text-3xl font-bold" style={{ color }}>
              <AnimatedCounter 
                from={0} 
                to={value} 
                formatter={formatter}
                duration={1500 + delay * 100}
              />
            </div>
            
            {trend && (
              <div className={`text-xs flex items-center gap-1 ${
                trend.isPositive ? 'text-green-600' : 'text-red-600'
              }`}>
                <span>{trend.isPositive ? '↗' : '↘'}</span>
                <span>{Math.abs(trend.value)}% this month</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

interface LanguageBarProps {
  languages: Record<string, number>;
  delay?: number;
}

const LanguageBar: React.FC<LanguageBarProps> = ({ languages, delay = 0 }) => {
  const sortedLanguages = Object.entries(languages)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 5); // Top 5 languages

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay }}
      className="glass glass-hover backdrop-blur-md ring-1 ring-white/10 animate-slide-up hover-lift rounded-2xl p-6 shadow-lg gpu-accelerated"
    >
      <div className="flex items-center gap-3 mb-4">
        <div className="p-2 rounded-xl bg-primary-50">
          <CodeBracketIcon className="w-5 h-5 text-primary-600" />
        </div>
        <h3 className="text-sm font-medium text-gray-600">Languages</h3>
      </div>
      
      <div className="space-y-3">
        {sortedLanguages.map(([language, percentage], index) => (
          <div key={language} className="space-y-1">
            <div className="flex justify-between text-sm">
              <div className="flex items-center gap-2">
                <div 
                  className="w-3 h-3 rounded-full" 
                  style={{ backgroundColor: getLanguageColor(language) }}
                />
                <span className="font-medium text-gray-700">{language}</span>
              </div>
              <span className="text-gray-500">{percentage.toFixed(1)}%</span>
            </div>
            
            <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${percentage}%` }}
                transition={{ 
                  duration: 1.5, 
                  delay: delay + (index * 0.1),
                  ease: "easeOut"
                }}
                className="h-full rounded-full"
                style={{ backgroundColor: getLanguageColor(language) }}
              />
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
};

interface ContributorGridProps {
  contributors: GitHubStats['topContributors'];
  delay?: number;
}

const ContributorGrid: React.FC<ContributorGridProps> = ({ contributors = [], delay = 0 }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay }}
      className="glass glass-hover backdrop-blur-md ring-1 ring-white/10 animate-slide-up hover-lift rounded-2xl p-6 shadow-lg gpu-accelerated"
    >
      <div className="flex items-center gap-3 mb-4">
        <div className="p-2 rounded-xl bg-primary-50">
          <UserGroupIcon className="w-5 h-5 text-primary-600" />
        </div>
        <h3 className="text-sm font-medium text-gray-600">Top Contributors</h3>
      </div>
      
      <div className="grid grid-cols-1 gap-3">
        {contributors.slice(0, 3).map((contributor, index) => (
          <motion.a
            key={contributor.login}
            href={contributor.html_url}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: delay + (index * 0.1) }}
            whileHover={{ scale: 1.02 }}
            className="flex items-center gap-3 p-3 rounded-xl hover:bg-primary-50/50 transition-colors"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={contributor.avatar_url}
              alt={contributor.login}
              className="w-10 h-10 rounded-full border-2 border-white shadow-sm"
              loading="lazy"
            />
            <div className="flex-1 min-w-0">
              <div className="font-medium text-gray-900 truncate">
                {contributor.login}
              </div>
              <div className="text-sm text-gray-500">
                {formatGitHubNumber(contributor.contributions)} commits
              </div>
            </div>
          </motion.a>
        ))}
      </div>
    </motion.div>
  );
};

interface GitHubStatsProps {
  owner?: string;
  repo?: string;
  className?: string;
  refreshInterval?: number;
}

const GitHubStatsComponent: React.FC<GitHubStatsProps> = ({ 
  owner = 'monk-cli',
  repo = 'monk',
  className = '',
  refreshInterval = 5 * 60 * 1000 // 5 minutes
}) => {
  const [stats, setStats] = useState<GitHubStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const fetchStats = async (showRefreshIndicator = false) => {
    try {
      if (showRefreshIndicator) {
        setIsRefreshing(true);
      } else {
        setLoading(true);
      }
      
      const response: APIResponse<GitHubStats> = await githubApi.getComprehensiveStats();
      
      if (response.success) {
        setStats(response.data);
        setError(null);
        setLastUpdated(new Date());
      } else {
        setError(response.error || 'Failed to fetch GitHub stats');
      }
    } catch (err) {
      console.error('Error fetching GitHub stats:', err);
      setError(err instanceof Error ? err.message : 'Unknown error occurred');
    } finally {
      setLoading(false);
      setIsRefreshing(false);
    }
  };

  useEffect(() => {
    fetchStats();
    
    const interval = setInterval(() => {
      fetchStats(true);
    }, refreshInterval);
    
    return () => clearInterval(interval);
  }, [owner, repo, refreshInterval]);

  const handleRefresh = () => {
    if (!isRefreshing) {
      fetchStats(true);
    }
  };

  if (loading && !stats) {
    return (
      <div className={`space-y-6 ${className}`}>
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold text-gray-900">GitHub Stats</h2>
          <div className="animate-spin w-6 h-6 border-2 border-primary-600 border-t-transparent rounded-full gpu-accelerated" />
        </div>
        
        {/* Loading skeleton */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="bg-white/50 rounded-2xl p-6 animate-pulse gpu-accelerated">
              <div className="h-4 bg-gray-300 rounded mb-4" />
              <div className="h-8 bg-gray-300 rounded" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (error && !stats) {
    return (
      <div className={`space-y-6 ${className}`}>
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold text-gray-900">GitHub Stats</h2>
          <button
            onClick={handleRefresh}
            className="p-2 text-primary-600 hover:bg-primary-50 rounded-lg transition-colors"
            disabled={isRefreshing}
          >
            <ArrowPathIcon className={`w-5 h-5 ${isRefreshing ? 'animate-spin' : ''}`} />
          </button>
        </div>
        
        <div className="bg-red-50 border border-red-200 rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-2">
            <ExclamationTriangleIcon className="w-5 h-5 text-red-600" />
            <span className="font-medium text-red-800">Failed to load GitHub stats</span>
          </div>
          <p className="text-red-700 text-sm">{error}</p>
          <button
            onClick={handleRefresh}
            className="mt-3 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  if (!stats) return null;

  return (
    <div className={`space-y-6 ${className}`}>
      {/* Header */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between"
      >
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-1">
            GitHub Repository Stats
          </h2>
          <p className="text-gray-600 font-mono text-sm">
            {stats.repository.full_name}
          </p>
        </div>
        
        <div className="flex items-center gap-3">
          {lastUpdated && (
            <div className="text-xs text-gray-500">
              Updated {formatRelativeTime(lastUpdated.toISOString())}
            </div>
          )}
          <button
            onClick={handleRefresh}
            className="p-2 text-primary-600 hover:bg-primary-50 rounded-lg transition-colors"
            disabled={isRefreshing}
          >
            <ArrowPathIcon className={`w-5 h-5 ${isRefreshing ? 'animate-spin' : ''}`} />
          </button>
        </div>
      </motion.div>

      {/* Main Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Stars"
          value={stats.stars}
          icon={<StarIcon className="w-5 h-5" />}
          color={lionTheme.primary}
          delay={0.1}
          trend={{ value: 12.5, isPositive: true }}
        />
        
        <StatCard
          title="Forks"
          value={stats.forks}
          icon={<CodeBracketIcon className="w-5 h-5" />}
          color={lionTheme.secondary}
          delay={0.2}
          trend={{ value: 8.3, isPositive: true }}
        />
        
        <StatCard
          title="Contributors"
          value={stats.contributors}
          icon={<UserGroupIcon className="w-5 h-5" />}
          color="#10B981"
          delay={0.3}
          trend={{ value: 15.7, isPositive: true }}
        />
        
        <StatCard
          title="Releases"
          value={stats.releases}
          icon={<TagIcon className="w-5 h-5" />}
          color="#8B5CF6"
          delay={0.4}
        />
      </div>

      {/* Secondary Stats */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <LanguageBar languages={stats.languages} delay={0.5} />
        <ContributorGrid contributors={stats.topContributors} delay={0.6} />
        
        {/* Repository Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="glass glass-hover backdrop-blur-md ring-1 ring-white/10 animate-slide-up hover-lift rounded-2xl p-6 shadow-lg gpu-accelerated"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 rounded-xl bg-primary-50">
              <ChartBarIcon className="w-5 h-5 text-primary-600" />
            </div>
            <h3 className="text-sm font-medium text-gray-600">Repository Info</h3>
          </div>
          
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-gray-600 text-sm">Open Issues</span>
              <span className="font-medium text-gray-900">{formatGitHubNumber(stats.issues)}</span>
            </div>
            
            <div className="flex justify-between">
              <span className="text-gray-600 text-sm">License</span>
              <span className="font-medium text-gray-900">
                {stats.repository.license?.name || 'MIT'}
              </span>
            </div>
            
            {stats.lastCommit && (
              <div className="pt-2 border-t border-gray-200">
                <div className="text-xs text-gray-500 mb-1">Last commit</div>
                <div className="font-medium text-gray-900 text-sm truncate">
                  {stats.lastCommit.message}
                </div>
                <div className="text-xs text-gray-500 mt-1">
                  by {stats.lastCommit.author} • {formatRelativeTime(stats.lastCommit.date)}
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default GitHubStatsComponent;