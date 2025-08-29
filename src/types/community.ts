/**
 * Community Integration Types - GitHub & Discord
 * TypeScript interfaces for all community data structures
 */

export interface GitHubRepository {
  id: number;
  name: string;
  full_name: string;
  description: string | null;
  html_url: string;
  stargazers_count: number;
  forks_count: number;
  language: string | null;
  open_issues_count: number;
  watchers_count: number;
  size: number;
  default_branch: string;
  pushed_at: string;
  created_at: string;
  updated_at: string;
  topics?: string[];
  license?: {
    key: string;
    name: string;
    spdx_id: string;
  } | null;
}

export interface GitHubStats {
  repository: GitHubRepository;
  stars: number;
  forks: number;
  issues: number;
  pullRequests: number;
  contributors: number;
  commits: number;
  releases: number;
  lastCommit?: {
    date: string;
    message: string;
    author: string;
  };
  languages: Record<string, number>;
  topContributors?: GitHubContributor[];
}

export interface GitHubContributor {
  login: string;
  id: number;
  avatar_url: string;
  html_url: string;
  contributions: number;
  type: string;
}

export interface GitHubRelease {
  id: number;
  tag_name: string;
  name: string | null;
  body: string | null;
  published_at: string;
  html_url: string;
  draft: boolean;
  prerelease: boolean;
}

export interface DiscordGuild {
  id: string;
  name: string;
  icon: string | null;
  description: string | null;
  approximate_member_count: number;
  approximate_presence_count: number;
  vanity_url_code: string | null;
  banner: string | null;
  features: string[];
}

export interface DiscordChannel {
  id: string;
  name: string;
  type: number;
  position: number;
  topic: string | null;
}

export interface DiscordMember {
  id: string;
  username: string;
  discriminator: string;
  avatar: string | null;
  nick: string | null;
  status: 'online' | 'idle' | 'dnd' | 'offline';
  activity?: {
    name: string;
    type: number;
  };
}

export interface DiscordWidget {
  guild: DiscordGuild;
  channels: DiscordChannel[];
  members: DiscordMember[];
  presence_count: number;
  instant_invite?: string;
}

export interface DiscordActivity {
  id: string;
  user: string;
  action: string;
  channel: string;
  timestamp: Date;
  type: 'message' | 'activity' | 'achievement' | 'contribution' | 'launch';
}

export interface EnhancedDiscordWidget extends DiscordWidget {
  recentActivity: DiscordActivity[];
  memberGrowth: {
    daily: number;
    weekly: number;
    monthly: number;
  };
  channelActivity: {
    channelId: string;
    messageCount: number;
    lastActivity: Date;
  }[];
}

export interface CommunityMetrics {
  github: {
    stars: number;
    forks: number;
    contributors: number;
    commits: number;
    issues: {
      open: number;
      closed: number;
    };
    pullRequests: {
      open: number;
      closed: number;
      merged: number;
    };
    releases: number;
    languages: Record<string, number>;
    activity: {
      commitsLastMonth: number;
      issuesLastMonth: number;
      prsLastMonth: number;
    };
  };
  discord: {
    totalMembers: number;
    onlineMembers: number;
    channels: number;
    activeChannels: string[];
    recentJoins: number;
  };
  combined: {
    totalCommunitySize: number;
    activityScore: number;
    healthScore: number;
    trendingScore: number;
  };
}

export interface APIResponse<T> {
  data: T;
  success: boolean;
  error?: string;
  timestamp: number;
  cached?: boolean;
  rateLimit?: {
    remaining: number;
    resetTime: number;
  };
}

export interface CacheEntry<T> {
  data: T;
  timestamp: number;
  expiry: number;
}

export interface GitHubApiConfig {
  owner: string;
  repo: string;
  token?: string;
  baseUrl?: string;
}

export interface DiscordApiConfig {
  guildId: string;
  botToken?: string;
  widgetUrl?: string;
}

export interface CommunityConfig {
  github: GitHubApiConfig;
  discord: DiscordApiConfig;
  cache?: {
    ttl: number; // Time to live in milliseconds
    maxSize: number;
  };
  fallback?: {
    enabled: boolean;
    mockData: boolean;
  };
}

// Animation and UI specific types
export interface AnimationConfig {
  duration: number;
  delay: number;
  easing: string;
}

export interface CounterAnimationProps {
  from: number;
  to: number;
  duration?: number;
  formatter?: (value: number) => string;
}

export interface StatCardProps {
  title: string;
  value: number | string;
  icon: React.ReactNode;
  trend?: {
    value: number;
    isPositive: boolean;
  };
  color: string;
  animation?: AnimationConfig;
}

export interface CommunityWidgetProps {
  config: CommunityConfig;
  showAnimation?: boolean;
  compact?: boolean;
  refreshInterval?: number;
}

export interface ErrorState {
  hasError: boolean;
  message?: string;
  code?: string;
  timestamp?: number;
}

export interface LoadingState {
  isLoading: boolean;
  progress?: number;
  message?: string;
}

// Utility types for data transformations
export type GitHubStatsKeys = keyof GitHubStats;
export type DiscordWidgetKeys = keyof DiscordWidget;
export type CommunityMetricsPath = 
  | 'github.stars'
  | 'github.forks'
  | 'github.contributors'
  | 'discord.totalMembers'
  | 'discord.onlineMembers'
  | 'combined.totalCommunitySize';

// Community types organized for easier importing
export interface CommunityTypes {
  GitHub: {
    Repository: GitHubRepository;
    Stats: GitHubStats;
    Contributor: GitHubContributor;
    Release: GitHubRelease;
    Config: GitHubApiConfig;
  };
  
  Discord: {
    Guild: DiscordGuild;
    Channel: DiscordChannel;
    Member: DiscordMember;
    Widget: DiscordWidget;
    Config: DiscordApiConfig;
  };
  
  API: {
    Response: APIResponse<unknown>;
    Cache: CacheEntry<unknown>;
    Config: CommunityConfig;
  };
  
  UI: {
    Animation: AnimationConfig;
    Counter: CounterAnimationProps;
    StatCard: StatCardProps;
    Widget: CommunityWidgetProps;
    Error: ErrorState;
    Loading: LoadingState;
  };
}

// Type guards for runtime type checking
export const isGitHubRepository = (obj: unknown): obj is GitHubRepository => {
  return obj !== null && typeof obj === 'object' && 'id' in obj && 'name' in obj && 
    typeof (obj as { id: unknown }).id === 'number' && typeof (obj as { name: unknown }).name === 'string';
};

export const isDiscordGuild = (obj: unknown): obj is DiscordGuild => {
  return obj !== null && typeof obj === 'object' && 'id' in obj && 'name' in obj && 
    typeof (obj as { id: unknown }).id === 'string' && typeof (obj as { name: unknown }).name === 'string';
};

export const isValidAPIResponse = <T>(obj: unknown): obj is APIResponse<T> => {
  return obj !== null && typeof obj === 'object' && 'success' in obj && 'data' in obj && 
    typeof (obj as { success: unknown }).success === 'boolean' && (obj as { data: unknown }).data !== undefined;
};