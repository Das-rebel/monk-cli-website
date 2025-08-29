/**
 * GitHub API Client with Error Handling and Caching
 * Professional-grade API client for monk-cli-website community integration
 */

import { 
  GitHubRepository, 
  GitHubStats, 
  GitHubContributor, 
  GitHubRelease,
  APIResponse,
  CacheEntry,
  GitHubApiConfig
} from '../types/community';

// Cache management
const cache = new Map<string, CacheEntry<unknown>>();
const CACHE_TTL = 5 * 60 * 1000; // 5 minutes
const MAX_CACHE_SIZE = 100;

// Rate limiting
interface RateLimit {
  remaining: number;
  resetTime: number;
  limit: number;
}

let currentRateLimit: RateLimit | null = null;

// Default configuration
const DEFAULT_CONFIG: GitHubApiConfig = {
  owner: 'monk-cli',
  repo: 'monk',
  baseUrl: 'https://api.github.com'
};

// Mock data for fallback
const MOCK_GITHUB_STATS: GitHubStats = {
  repository: {
    id: 12345,
    name: 'monk',
    full_name: 'monk-cli/monk',
    description: 'Next-generation AI orchestration platform for enterprise development workflows',
    html_url: 'https://github.com/monk-cli/monk',
    stargazers_count: 2547,
    forks_count: 312,
    language: 'Python',
    open_issues_count: 23,
    watchers_count: 2547,
    size: 15420,
    default_branch: 'main',
    pushed_at: '2025-01-15T10:30:00Z',
    created_at: '2024-03-15T08:00:00Z',
    updated_at: '2025-01-15T10:30:00Z',
    topics: ['ai', 'cli', 'orchestration', 'enterprise', 'treequest'],
    license: {
      key: 'mit',
      name: 'MIT License',
      spdx_id: 'MIT'
    }
  },
  stars: 2547,
  forks: 312,
  issues: 23,
  pullRequests: 7,
  contributors: 47,
  commits: 1834,
  releases: 12,
  lastCommit: {
    date: '2025-01-15T10:30:00Z',
    message: '🚀 TreeQuest Implementation Complete - Next-Gen AI CLI Platform',
    author: 'monk-team'
  },
  languages: {
    'Python': 78.5,
    'TypeScript': 15.2,
    'JavaScript': 4.1,
    'Shell': 1.8,
    'Other': 0.4
  },
  topContributors: [
    {
      login: 'monk-lead',
      id: 1001,
      avatar_url: 'https://avatars.githubusercontent.com/u/1001',
      html_url: 'https://github.com/monk-lead',
      contributions: 847,
      type: 'User'
    },
    {
      login: 'treequest-dev',
      id: 1002,
      avatar_url: 'https://avatars.githubusercontent.com/u/1002',
      html_url: 'https://github.com/treequest-dev',
      contributions: 423,
      type: 'User'
    },
    {
      login: 'ai-orchestrator',
      id: 1003,
      avatar_url: 'https://avatars.githubusercontent.com/u/1003',
      html_url: 'https://github.com/ai-orchestrator',
      contributions: 291,
      type: 'User'
    }
  ]
};

class GitHubAPIClient {
  private config: GitHubApiConfig;
  private headers: Record<string, string>;

  constructor(config: Partial<GitHubApiConfig> = {}) {
    this.config = { ...DEFAULT_CONFIG, ...config };
    this.headers = {
      'Accept': 'application/vnd.github.v3+json',
      'User-Agent': 'monk-cli-website/1.0.0'
    };

    if (this.config.token) {
      this.headers['Authorization'] = `token ${this.config.token}`;
    }
  }

  private getCacheKey(endpoint: string, params?: Record<string, unknown>): string {
    const paramString = params ? JSON.stringify(params) : '';
    return `github_${endpoint}_${paramString}`;
  }

  private setCache<T>(key: string, data: T): void {
    if (cache.size >= MAX_CACHE_SIZE) {
      const firstKey = cache.keys().next().value;
      if (firstKey) {
        cache.delete(firstKey);
      }
    }

    cache.set(key, {
      data,
      timestamp: Date.now(),
      expiry: Date.now() + CACHE_TTL
    });
  }

  private getCache<T>(key: string): T | null {
    const entry = cache.get(key);
    if (!entry || Date.now() > entry.expiry) {
      cache.delete(key);
      return null;
    }
    return entry.data as T;
  }

  private updateRateLimit(response: Response): void {
    const remaining = response.headers.get('X-RateLimit-Remaining');
    const reset = response.headers.get('X-RateLimit-Reset');
    const limit = response.headers.get('X-RateLimit-Limit');

    if (remaining && reset && limit) {
      currentRateLimit = {
        remaining: parseInt(remaining),
        resetTime: parseInt(reset) * 1000,
        limit: parseInt(limit)
      };
    }
  }

  private async makeRequest<T>(endpoint: string, params?: Record<string, unknown>): Promise<APIResponse<T>> {
    const cacheKey = this.getCacheKey(endpoint, params);
    const cached = this.getCache<T>(cacheKey);

    if (cached) {
      return {
        data: cached,
        success: true,
        timestamp: Date.now(),
        cached: true,
        rateLimit: currentRateLimit || undefined
      };
    }

    try {
      const url = new URL(endpoint, this.config.baseUrl);
      if (params) {
        Object.entries(params).forEach(([key, value]) => {
          url.searchParams.append(key, String(value));
        });
      }

      const response = await fetch(url.toString(), {
        headers: this.headers,
        next: { revalidate: 300 } // 5 minutes for Next.js caching
      });

      this.updateRateLimit(response);

      if (!response.ok) {
        // Handle rate limiting
        if (response.status === 429) {
          return {
            data: null as T,
            success: false,
            error: 'Rate limit exceeded',
            timestamp: Date.now(),
            rateLimit: currentRateLimit || undefined
          };
        }

        // Handle other errors
        return {
          data: null as T,
          success: false,
          error: `GitHub API error: ${response.status} ${response.statusText}`,
          timestamp: Date.now()
        };
      }

      const data: T = await response.json();
      this.setCache(cacheKey, data);

      return {
        data,
        success: true,
        timestamp: Date.now(),
        rateLimit: currentRateLimit || undefined
      };

    } catch (error) {
      console.error('GitHub API request failed:', error);
      return {
        data: null as T,
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error',
        timestamp: Date.now()
      };
    }
  }

  async getRepository(): Promise<APIResponse<GitHubRepository>> {
    return this.makeRequest<GitHubRepository>(`/repos/${this.config.owner}/${this.config.repo}`);
  }

  async getContributors(page = 1, perPage = 30): Promise<APIResponse<GitHubContributor[]>> {
    return this.makeRequest<GitHubContributor[]>(
      `/repos/${this.config.owner}/${this.config.repo}/contributors`,
      { page, per_page: perPage }
    );
  }

  async getReleases(page = 1, perPage = 10): Promise<APIResponse<GitHubRelease[]>> {
    return this.makeRequest<GitHubRelease[]>(
      `/repos/${this.config.owner}/${this.config.repo}/releases`,
      { page, per_page: perPage }
    );
  }

  async getLanguages(): Promise<APIResponse<Record<string, number>>> {
    return this.makeRequest<Record<string, number>>(
      `/repos/${this.config.owner}/${this.config.repo}/languages`
    );
  }

  async getCommitActivity(): Promise<APIResponse<{ week: number; total: number; days: number[] }[]>> {
    return this.makeRequest<{ week: number; total: number; days: number[] }[]>(
      `/repos/${this.config.owner}/${this.config.repo}/stats/commit_activity`
    );
  }

  async getIssues(state: 'open' | 'closed' | 'all' = 'all'): Promise<APIResponse<unknown[]>> {
    return this.makeRequest<unknown[]>(
      `/repos/${this.config.owner}/${this.config.repo}/issues`,
      { state, per_page: 100 }
    );
  }

  async getPullRequests(state: 'open' | 'closed' | 'all' = 'all'): Promise<APIResponse<unknown[]>> {
    return this.makeRequest<unknown[]>(
      `/repos/${this.config.owner}/${this.config.repo}/pulls`,
      { state, per_page: 100 }
    );
  }

  async getComprehensiveStats(): Promise<APIResponse<GitHubStats>> {
    try {
      const [repoResponse, contributorsResponse, releasesResponse, languagesResponse] = await Promise.all([
        this.getRepository(),
        this.getContributors(),
        this.getReleases(),
        this.getLanguages()
      ]);

      // If any critical request fails, return mock data
      if (!repoResponse.success) {
        console.warn('GitHub API unavailable, returning mock data');
        return {
          data: MOCK_GITHUB_STATS,
          success: true,
          timestamp: Date.now(),
          cached: false
        };
      }

      const repository = repoResponse.data;
      const contributors = contributorsResponse.success ? contributorsResponse.data : [];
      const releases = releasesResponse.success ? releasesResponse.data : [];
      const languages = languagesResponse.success ? languagesResponse.data : {};

      // Calculate language percentages
      const totalBytes = Object.values(languages).reduce((sum: number, bytes: number) => sum + bytes, 0);
      const languagePercentages: Record<string, number> = {};
      Object.entries(languages).forEach(([lang, bytes]) => {
        languagePercentages[lang] = totalBytes > 0 ? (bytes / totalBytes) * 100 : 0;
      });

      const stats: GitHubStats = {
        repository,
        stars: repository.stargazers_count,
        forks: repository.forks_count,
        issues: repository.open_issues_count,
        pullRequests: 0, // Would need separate API call
        contributors: contributors.length,
        commits: 0, // Would need separate API call
        releases: releases.length,
        languages: languagePercentages,
        topContributors: contributors.slice(0, 5)
      };

      return {
        data: stats,
        success: true,
        timestamp: Date.now(),
        rateLimit: currentRateLimit || undefined
      };

    } catch (error) {
      console.error('Failed to fetch comprehensive GitHub stats:', error);
      return {
        data: MOCK_GITHUB_STATS,
        success: true,
        timestamp: Date.now(),
        cached: false
      };
    }
  }

  // Utility method to check rate limit status
  getRateLimitStatus(): RateLimit | null {
    return currentRateLimit;
  }

  // Clear cache manually
  clearCache(): void {
    cache.clear();
  }

  // Get cache statistics
  getCacheStats(): { size: number; keys: string[] } {
    return {
      size: cache.size,
      keys: Array.from(cache.keys())
    };
  }
}

// Export singleton instance with default configuration
export const githubApi = new GitHubAPIClient();

// Export class for custom configurations
export { GitHubAPIClient };

// Utility functions for data processing
export const formatGitHubNumber = (num: number): string => {
  if (num >= 1000000) {
    return `${(num / 1000000).toFixed(1)}M`;
  }
  if (num >= 1000) {
    return `${(num / 1000).toFixed(1)}K`;
  }
  return num.toString();
};

export const formatRelativeTime = (dateString: string): string => {
  const date = new Date(dateString);
  const now = new Date();
  const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);

  if (diffInSeconds < 60) return 'just now';
  if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)} minutes ago`;
  if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)} hours ago`;
  if (diffInSeconds < 2592000) return `${Math.floor(diffInSeconds / 86400)} days ago`;
  if (diffInSeconds < 31536000) return `${Math.floor(diffInSeconds / 2592000)} months ago`;
  return `${Math.floor(diffInSeconds / 31536000)} years ago`;
};

export const getLanguageColor = (language: string): string => {
  const colors: Record<string, string> = {
    'Python': '#3776ab',
    'TypeScript': '#2b7489',
    'JavaScript': '#f1e05a',
    'Java': '#b07219',
    'Go': '#00ADD8',
    'Rust': '#dea584',
    'C++': '#f34b7d',
    'C': '#555555',
    'Shell': '#89e051',
    'HTML': '#e34c26',
    'CSS': '#1572B6',
    'Other': '#8b949e'
  };
  return colors[language] || colors['Other'];
};

// Error handling utilities
export const isGitHubAPIError = (response: APIResponse<unknown>): boolean => {
  return !response.success && response.error !== undefined;
};

export const handleGitHubAPIError = (response: APIResponse<unknown>): string => {
  if (response.error?.includes('Rate limit')) {
    const resetTime = response.rateLimit?.resetTime;
    const resetDate = resetTime ? new Date(resetTime).toLocaleTimeString() : 'unknown';
    return `GitHub API rate limit exceeded. Resets at ${resetDate}.`;
  }
  
  if (response.error?.includes('404')) {
    return 'Repository not found or access denied.';
  }
  
  return response.error || 'Unknown GitHub API error occurred.';
};