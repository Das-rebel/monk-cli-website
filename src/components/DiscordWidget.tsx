'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  UsersIcon, 
  ChatBubbleLeftEllipsisIcon,
  GlobeAltIcon,
  ArrowPathIcon,
  ExclamationTriangleIcon,
  CheckCircleIcon
} from '@heroicons/react/24/outline';
import { DiscordWidget, DiscordMember, EnhancedDiscordWidget, DiscordActivity } from '../types/community';
import { discordApi, formatDiscordActivity, getActivityTypeIcon } from '../lib/discord-api';

interface StatusIndicatorProps {
  status: DiscordMember['status'];
  size?: 'sm' | 'md' | 'lg';
}

const StatusIndicator: React.FC<StatusIndicatorProps> = ({ status, size = 'md' }) => {
  const sizeClasses = {
    sm: 'w-2 h-2',
    md: 'w-3 h-3', 
    lg: 'w-4 h-4'
  };
  
  const statusColors = {
    online: 'bg-green-500',
    idle: 'bg-yellow-500',
    dnd: 'bg-red-500',
    offline: 'bg-gray-400'
  };
  
  return (
    <div className="relative">
      <div className={`${sizeClasses[size]} ${statusColors[status]} rounded-full border-2 border-white relative z-10`} />
      {status === 'online' && (
        <div className={`${sizeClasses[size]} ${statusColors[status]} rounded-full border-2 border-white absolute top-0 left-0 animate-ping opacity-75`} />
      )}
    </div>
  );
};

interface MemberAvatarProps {
  member: DiscordMember;
  size?: 'sm' | 'md' | 'lg';
  showStatus?: boolean;
}

const MemberAvatar: React.FC<MemberAvatarProps> = ({ 
  member, 
  size = 'md', 
  showStatus = true 
}) => {
  const sizeClasses = {
    sm: 'w-8 h-8',
    md: 'w-10 h-10',
    lg: 'w-12 h-12'
  };
  
  // Generate avatar from username if no avatar provided
  const avatarUrl = member.avatar 
    ? `https://cdn.discordapp.com/avatars/${member.id}/${member.avatar}.png`
    : null;
    
  const generateAvatarColor = (username: string) => {
    let hash = 0;
    for (let i = 0; i < username.length; i++) {
      hash = username.charCodeAt(i) + ((hash << 5) - hash);
    }
    const hue = Math.abs(hash) % 360;
    return `hsl(${hue}, 65%, 55%)`;
  };
  
  return (
    <div className={`relative ${sizeClasses[size]} flex-shrink-0`}>
      {avatarUrl ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={avatarUrl}
          alt={member.username}
          className={`${sizeClasses[size]} rounded-full object-cover`}
          loading="lazy"
        />
      ) : (
        <div 
          className={`${sizeClasses[size]} rounded-full flex items-center justify-center text-white font-bold text-sm`}
          style={{ backgroundColor: generateAvatarColor(member.username) }}
        >
          {member.username.charAt(0).toUpperCase()}
        </div>
      )}
      
      {showStatus && (
        <div className="absolute -bottom-0.5 -right-0.5">
          <StatusIndicator status={member.status} size="sm" />
        </div>
      )}
    </div>
  );
};

interface MemberListProps {
  members: DiscordMember[];
  maxVisible?: number;
}

const MemberList: React.FC<MemberListProps> = ({ members, maxVisible = 5 }) => {
  const visibleMembers = members.slice(0, maxVisible);
  const remainingCount = members.length - maxVisible;
  
  return (
    <div className="space-y-2">
      <AnimatePresence>
        {visibleMembers.map((member, index) => (
          <motion.div
            key={member.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            transition={{ duration: 0.3, delay: index * 0.05 }}
            className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50/50 transition-colors"
          >
            <MemberAvatar member={member} size="sm" />
            
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <span className="font-medium text-gray-900 text-sm truncate">
                  {member.nick || member.username}
                </span>
                {member.discriminator !== '0' && (
                  <span className="text-xs text-gray-500">#{member.discriminator}</span>
                )}
              </div>
              
              {member.activity && (
                <div className="text-xs text-gray-600 truncate">
                  {member.activity.name}
                </div>
              )}
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
      
      {remainingCount > 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-xs text-gray-500 text-center py-2"
        >
          +{remainingCount} more member{remainingCount !== 1 ? 's' : ''}
        </motion.div>
      )}
    </div>
  );
};

interface RecentActivityProps {
  activities: DiscordActivity[];
  maxVisible?: number;
}

const RecentActivity: React.FC<RecentActivityProps> = ({ activities, maxVisible = 3 }) => {
  const visibleActivities = activities.slice(0, maxVisible);
  
  return (
    <div className="space-y-2">
      <AnimatePresence>
        {visibleActivities.map((activity, index) => (
          <motion.div
            key={activity.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            transition={{ duration: 0.3, delay: index * 0.05 }}
            className="flex items-start gap-3 p-3 bg-gradient-to-r from-blue-50/50 to-purple-50/50 rounded-xl border border-blue-100/50 hover:border-blue-200/70 transition-colors"
          >
            <div className="text-lg flex-shrink-0 mt-0.5">
              {getActivityTypeIcon(activity.type)}
            </div>
            
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <span className="font-medium text-gray-900 text-sm">
                  {activity.user}
                </span>
                <span className="text-xs text-gray-500">
                  in #{activity.channel}
                </span>
              </div>
              
              <p className="text-xs text-gray-700 mb-1">
                {activity.action}
              </p>
              
              <div className="text-xs text-gray-500">
                {formatDiscordActivity(activity)}
              </div>
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
      
      {activities.length > maxVisible && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-xs text-gray-500 text-center py-2"
        >
          +{activities.length - maxVisible} more activities
        </motion.div>
      )}
    </div>
  );
};

interface ChannelListProps {
  channels: DiscordWidget['channels'];
}

const ChannelList: React.FC<ChannelListProps> = ({ channels }) => {
  const textChannels = channels
    .filter(channel => channel.type === 0)
    .sort((a, b) => a.position - b.position)
    .slice(0, 4);
    
  return (
    <div className="space-y-1">
      {textChannels.map((channel, index) => (
        <motion.div
          key={channel.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: index * 0.05 }}
          className="flex items-center gap-2 p-2 rounded hover:bg-gray-50/50 transition-colors"
        >
          <div className="text-gray-400">
            #
          </div>
          <span className="text-sm font-medium text-gray-700">
            {channel.name}
          </span>
        </motion.div>
      ))}
    </div>
  );
};

interface DiscordWidgetProps {
  guildId?: string;
  className?: string;
  compact?: boolean;
  refreshInterval?: number;
}

const DiscordWidgetComponent: React.FC<DiscordWidgetProps> = ({ 
  guildId = 'monk-cli-community',
  className = '',
  compact = false,
  refreshInterval = 2 * 60 * 1000 // 2 minutes for real-time feel
}) => {
  const [widget, setWidget] = useState<EnhancedDiscordWidget | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);

  const fetchDiscordWidget = async (showRefreshIndicator = false) => {
    try {
      if (showRefreshIndicator) {
        setIsRefreshing(true);
      } else {
        setLoading(true);
      }
      
      // Use the enhanced Discord API for real-time features
      const response = await discordApi.getEnhancedGuildWidget();
      
      if (response.success && response.data) {
        setWidget(response.data);
        setError(null);
        setLastUpdated(new Date());
      } else {
        setError(response.error || 'Failed to load Discord widget');
        // Fallback handled by API
        if (response.data) {
          setWidget(response.data);
        }
      }
      
    } catch (err) {
      console.error('Error fetching Discord widget:', err);
      setError(err instanceof Error ? err.message : 'Failed to load Discord widget');
    } finally {
      setLoading(false);
      setIsRefreshing(false);
    }
  };

  useEffect(() => {
    fetchDiscordWidget();
    
    const interval = setInterval(() => {
      fetchDiscordWidget(true);
    }, refreshInterval);
    
    return () => clearInterval(interval);
  }, [guildId, refreshInterval]);

  const handleRefresh = () => {
    if (!isRefreshing) {
      fetchDiscordWidget(true);
    }
  };

  const handleJoinDiscord = () => {
    if (widget?.instant_invite) {
      window.open(widget.instant_invite, '_blank', 'noopener,noreferrer');
    }
  };

  if (loading && !widget) {
    return (
      <div className={`bg-white/80 backdrop-blur-sm border border-white/20 rounded-2xl p-6 shadow-lg ${className}`}>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold text-gray-900">Discord Community</h3>
          <div className="animate-spin w-5 h-5 border-2 border-primary-600 border-t-transparent rounded-full gpu-accelerated" />
        </div>
        
        <div className="space-y-3 animate-pulse gpu-accelerated">
          <div className="h-4 bg-gray-300 rounded" />
          <div className="h-4 bg-gray-300 rounded w-3/4" />
          <div className="h-4 bg-gray-300 rounded w-1/2" />
        </div>
      </div>
    );
  }

  if (error && !widget) {
    return (
      <div className={`bg-white/80 backdrop-blur-sm border border-white/20 rounded-2xl p-6 shadow-lg ${className}`}>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold text-gray-900">Discord Community</h3>
          <button
            onClick={handleRefresh}
            className="p-2 text-primary-600 hover:bg-primary-50 rounded-lg transition-colors"
            disabled={isRefreshing}
          >
            <ArrowPathIcon className={`w-5 h-5 ${isRefreshing ? 'animate-spin' : ''}`} />
          </button>
        </div>
        
        <div className="bg-red-50 border border-red-200 rounded-xl p-4">
          <div className="flex items-center gap-2 mb-2">
            <ExclamationTriangleIcon className="w-4 h-4 text-red-600" />
            <span className="font-medium text-red-800 text-sm">Discord Unavailable</span>
          </div>
          <p className="text-red-700 text-xs">{error}</p>
        </div>
      </div>
    );
  }

  if (!widget) return null;

  const onlineMembers = widget.members.filter(member => member.status === 'online');

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className={`bg-white/80 backdrop-blur-sm border border-white/20 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 ${className}`}
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-6">
        <div className="flex items-start gap-4">
          <div className="p-3 bg-indigo-100 rounded-xl">
            <ChatBubbleLeftEllipsisIcon className="w-6 h-6 text-indigo-600" />
          </div>
          
          <div>
            <h3 className="text-xl font-bold text-gray-900 mb-1">
              {widget.guild.name}
            </h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              {widget.guild.description || 'Join our community to discuss MONK CLI, TreeQuest, and AI orchestration.'}
            </p>
          </div>
        </div>
        
        <button
          onClick={handleRefresh}
          className="p-2 text-gray-400 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-colors"
          disabled={isRefreshing}
        >
          <ArrowPathIcon className={`w-4 h-4 ${isRefreshing ? 'animate-spin' : ''}`} />
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="text-center p-4 bg-green-50 rounded-xl border border-green-200 relative overflow-hidden"
        >
          <div className="absolute top-2 right-2">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-ping gpu-accelerated" />
          </div>
          <div className="text-2xl font-bold text-green-700">
            {widget.presence_count.toLocaleString()}
          </div>
          <div className="text-xs text-green-600 font-medium">Online Now</div>
          {widget.memberGrowth && (
            <div className="text-xs text-green-500 mt-1">
              +{widget.memberGrowth.daily} today
            </div>
          )}
        </motion.div>
        
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="text-center p-4 bg-blue-50 rounded-xl border border-blue-200"
        >
          <div className="text-2xl font-bold text-blue-700">
            {widget.guild.approximate_member_count.toLocaleString()}
          </div>
          <div className="text-xs text-blue-600 font-medium">Total Members</div>
          {widget.memberGrowth && (
            <div className="text-xs text-blue-500 mt-1">
              +{widget.memberGrowth.weekly} this week
            </div>
          )}
        </motion.div>
        
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="text-center p-4 bg-purple-50 rounded-xl border border-purple-200"
        >
          <div className="text-2xl font-bold text-purple-700">
            {widget.channels.filter(c => c.type === 0).length}
          </div>
          <div className="text-xs text-purple-600 font-medium">Active Channels</div>
          <div className="text-xs text-purple-500 mt-1">
            24/7 support
          </div>
        </motion.div>
      </div>

      {!compact && (
        <>
          {/* Online Members */}
          <div className="mb-6">
            <div className="flex items-center gap-2 mb-3">
              <UsersIcon className="w-4 h-4 text-gray-600" />
              <span className="text-sm font-medium text-gray-700">
                Online Members ({onlineMembers.length})
              </span>
            </div>
            <MemberList members={onlineMembers} maxVisible={3} />
          </div>

          {/* Recent Activity */}
          {widget.recentActivity && widget.recentActivity.length > 0 && (
            <div className="mb-6">
              <div className="flex items-center gap-2 mb-3">
                <ChatBubbleLeftEllipsisIcon className="w-4 h-4 text-gray-600" />
                <span className="text-sm font-medium text-gray-700">Recent Activity</span>
                <div className="flex-1" />
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse gpu-accelerated" />
              </div>
              <RecentActivity activities={widget.recentActivity} maxVisible={3} />
            </div>
          )}

          {/* Channels */}
          <div className="mb-6">
            <div className="flex items-center gap-2 mb-3">
              <GlobeAltIcon className="w-4 h-4 text-gray-600" />
              <span className="text-sm font-medium text-gray-700">Popular Channels</span>
            </div>
            <ChannelList channels={widget.channels} />
          </div>
        </>
      )}

      {/* Join Button */}
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={handleJoinDiscord}
        className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-medium py-3 px-6 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl"
      >
        <div className="flex items-center justify-center gap-2">
          <CheckCircleIcon className="w-5 h-5" />
          <span>Join Discord Community</span>
        </div>
      </motion.button>
      
      {/* Footer */}
      {lastUpdated && (
        <div className="mt-4 text-center text-xs text-gray-500">
          Last updated: {lastUpdated.toLocaleTimeString()}
        </div>
      )}
    </motion.div>
  );
};

export default DiscordWidgetComponent;