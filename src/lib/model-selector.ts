/**
 * TreeQuest Model Selector
 * Intelligently selects optimal LLM models for specific task types and requirements
 */

import { TaskType, TaskComplexity } from './task-classifier';

export interface LLMProvider {
  provider: string;
  model: string;
}

export interface ModelCapabilities {
  codeGeneration: number;      // 0-1 score for code generation quality
  uiDesign: number;           // 0-1 score for UI/design tasks
  apiIntegration: number;     // 0-1 score for API integration
  dataProcessing: number;     // 0-1 score for data processing
  documentation: number;      // 0-1 score for documentation writing
  testing: number;           // 0-1 score for test generation
  optimization: number;      // 0-1 score for optimization tasks
  debugging: number;         // 0-1 score for debugging capabilities
  architecture: number;      // 0-1 score for architectural decisions
  configuration: number;     // 0-1 score for configuration tasks
  speed: number;            // 0-1 score for response speed
  cost: number;             // 0-1 score for cost efficiency (1 = cheapest)
  reliability: number;       // 0-1 score for reliability/consistency
}

export interface ModelMetrics {
  provider: LLMProvider;
  capabilities: ModelCapabilities;
  contextWindow: number;
  costPerToken: number;
  averageResponseTime: number;
  availabilityScore: number;
  lastUpdated: Date;
}

export interface TaskRequirements {
  type: TaskType;
  complexity: TaskComplexity;
  requirements: string[];
  maxCost?: number;
  maxResponseTime?: number;
  minQualityThreshold?: number;
}

export class ModelSelector {
  private modelDatabase: Map<string, ModelMetrics>;
  private performanceHistory: Map<string, PerformanceRecord[]>;
  private fallbackChain: LLMProvider[];

  constructor() {
    this.modelDatabase = new Map();
    this.performanceHistory = new Map();
    this.initializeModelDatabase();
    this.initializeFallbackChain();
  }

  /**
   * Select the optimal model for a given task
   */
  async selectOptimalModel(requirements: TaskRequirements): Promise<LLMProvider> {
    const candidates = this.getCandidateModels(requirements);
    
    if (candidates.length === 0) {
      console.warn('No suitable models found, using fallback');
      return this.fallbackChain[0];
    }

    // Score each candidate model
    const scoredCandidates = candidates.map(model => ({
      model: model.provider,
      score: this.calculateModelScore(model, requirements),
      metrics: model
    }));

    // Sort by score (highest first)
    scoredCandidates.sort((a, b) => b.score - a.score);

    const selectedModel = scoredCandidates[0].model;
    
    // Update performance tracking
    this.trackModelSelection(selectedModel, requirements);

    return selectedModel;
  }

  /**
   * Get multiple model options with rankings
   */
  async getModelRecommendations(requirements: TaskRequirements, limit: number = 3): Promise<Array<{model: LLMProvider, score: number, reasoning: string}>> {
    const candidates = this.getCandidateModels(requirements);
    
    const recommendations = candidates
      .map(model => ({
        model: model.provider,
        score: this.calculateModelScore(model, requirements),
        reasoning: this.generateRecommendationReasoning(model, requirements),
        metrics: model
      }))
      .sort((a, b) => b.score - a.score)
      .slice(0, limit);

    return recommendations;
  }

  /**
   * Update model performance based on execution results
   */
  async updateModelPerformance(
    model: LLMProvider, 
    task: TaskRequirements, 
    actualPerformance: {
      executionTime: number;
      qualityScore: number;
      cost: number;
      success: boolean;
    }
  ) {
    const key = `${model.provider}/${model.model}`;
    const history = this.performanceHistory.get(key) || [];
    
    history.push({
      timestamp: new Date(),
      taskType: task.type,
      complexity: task.complexity,
      performance: actualPerformance
    });

    // Keep only recent 100 records per model
    if (history.length > 100) {
      history.splice(0, history.length - 100);
    }

    this.performanceHistory.set(key, history);

    // Update model metrics based on recent performance
    this.recalibrateModelMetrics(key);
  }

  /**
   * Get model performance analytics
   */
  async getModelAnalytics() {
    const analytics = new Map<string, any>();

    for (const [modelKey, metrics] of this.modelDatabase) {
      const history = this.performanceHistory.get(modelKey) || [];
      const recentHistory = history.slice(-20); // Last 20 executions

      analytics.set(modelKey, {
        totalExecutions: history.length,
        recentPerformance: {
          averageQuality: this.calculateAverage(recentHistory.map(r => r.performance.qualityScore)),
          averageSpeed: this.calculateAverage(recentHistory.map(r => r.performance.executionTime)),
          successRate: recentHistory.filter(r => r.performance.success).length / recentHistory.length,
          averageCost: this.calculateAverage(recentHistory.map(r => r.performance.cost))
        },
        capabilities: metrics.capabilities,
        lastUsed: recentHistory[recentHistory.length - 1]?.timestamp
      });
    }

    return Object.fromEntries(analytics);
  }

  // Private initialization methods

  private initializeModelDatabase() {
    const models: ModelMetrics[] = [
      {
        provider: { provider: 'openai', model: 'gpt-4-turbo' },
        capabilities: {
          codeGeneration: 0.9,
          uiDesign: 0.7,
          apiIntegration: 0.85,
          dataProcessing: 0.8,
          documentation: 0.85,
          testing: 0.8,
          optimization: 0.75,
          debugging: 0.85,
          architecture: 0.9,
          configuration: 0.7,
          speed: 0.6,
          cost: 0.3,
          reliability: 0.9
        },
        contextWindow: 128000,
        costPerToken: 0.00003,
        averageResponseTime: 3000,
        availabilityScore: 0.99,
        lastUpdated: new Date()
      },
      {
        provider: { provider: 'anthropic', model: 'claude-sonnet' },
        capabilities: {
          codeGeneration: 0.95,
          uiDesign: 0.8,
          apiIntegration: 0.9,
          dataProcessing: 0.85,
          documentation: 0.9,
          testing: 0.85,
          optimization: 0.8,
          debugging: 0.9,
          architecture: 0.95,
          configuration: 0.75,
          speed: 0.7,
          cost: 0.4,
          reliability: 0.95
        },
        contextWindow: 200000,
        costPerToken: 0.000015,
        averageResponseTime: 2500,
        availabilityScore: 0.98,
        lastUpdated: new Date()
      },
      {
        provider: { provider: 'google', model: 'gemini-pro' },
        capabilities: {
          codeGeneration: 0.8,
          uiDesign: 0.85,
          apiIntegration: 0.8,
          dataProcessing: 0.9,
          documentation: 0.8,
          testing: 0.75,
          optimization: 0.85,
          debugging: 0.75,
          architecture: 0.8,
          configuration: 0.8,
          speed: 0.8,
          cost: 0.7,
          reliability: 0.9
        },
        contextWindow: 100000,
        costPerToken: 0.00001,
        averageResponseTime: 2000,
        availabilityScore: 0.95,
        lastUpdated: new Date()
      },
      {
        provider: { provider: 'groq', model: 'llama-70b' },
        capabilities: {
          codeGeneration: 0.75,
          uiDesign: 0.6,
          apiIntegration: 0.7,
          dataProcessing: 0.8,
          documentation: 0.75,
          testing: 0.7,
          optimization: 0.7,
          debugging: 0.7,
          architecture: 0.75,
          configuration: 0.8,
          speed: 0.95,
          cost: 0.9,
          reliability: 0.85
        },
        contextWindow: 32000,
        costPerToken: 0.000005,
        averageResponseTime: 800,
        availabilityScore: 0.92,
        lastUpdated: new Date()
      },
      {
        provider: { provider: 'local', model: 'codellama-34b' },
        capabilities: {
          codeGeneration: 0.7,
          uiDesign: 0.4,
          apiIntegration: 0.6,
          dataProcessing: 0.65,
          documentation: 0.6,
          testing: 0.65,
          optimization: 0.6,
          debugging: 0.65,
          architecture: 0.5,
          configuration: 0.7,
          speed: 0.9,
          cost: 1.0,
          reliability: 0.8
        },
        contextWindow: 16000,
        costPerToken: 0,
        averageResponseTime: 1500,
        availabilityScore: 0.95,
        lastUpdated: new Date()
      }
    ];

    models.forEach(model => {
      const key = `${model.provider.provider}/${model.provider.model}`;
      this.modelDatabase.set(key, model);
    });
  }

  private initializeFallbackChain() {
    this.fallbackChain = [
      { provider: 'anthropic', model: 'claude-sonnet' },
      { provider: 'openai', model: 'gpt-4-turbo' },
      { provider: 'google', model: 'gemini-pro' },
      { provider: 'groq', model: 'llama-70b' },
      { provider: 'local', model: 'codellama-34b' }
    ];
  }

  // Private helper methods

  private getCandidateModels(requirements: TaskRequirements): ModelMetrics[] {
    return Array.from(this.modelDatabase.values()).filter(model => {
      // Filter by availability
      if (model.availabilityScore < 0.9) return false;

      // Filter by cost constraints
      if (requirements.maxCost && model.costPerToken > requirements.maxCost) return false;

      // Filter by response time constraints
      if (requirements.maxResponseTime && model.averageResponseTime > requirements.maxResponseTime) return false;

      // Filter by quality threshold
      const taskCapability = this.getTaskCapability(model.capabilities, requirements.type);
      if (requirements.minQualityThreshold && taskCapability < requirements.minQualityThreshold) return false;

      return true;
    });
  }

  private calculateModelScore(model: ModelMetrics, requirements: TaskRequirements): number {
    const capabilities = model.capabilities;
    const taskCapability = this.getTaskCapability(capabilities, requirements.type);
    
    // Base score from task-specific capability
    let score = taskCapability * 0.4;

    // Complexity adjustments
    const complexityMultiplier = this.getComplexityMultiplier(requirements.complexity);
    score *= complexityMultiplier;

    // Add weighted factors
    score += capabilities.speed * 0.15;
    score += capabilities.cost * 0.15;
    score += capabilities.reliability * 0.2;
    score += model.availabilityScore * 0.1;

    // Historical performance bonus
    const historicalBonus = this.getHistoricalPerformanceBonus(model.provider, requirements);
    score += historicalBonus * 0.1;

    return Math.min(score, 1.0);
  }

  private getTaskCapability(capabilities: ModelCapabilities, taskType: TaskType): number {
    switch (taskType) {
      case TaskType.CODE_GENERATION: return capabilities.codeGeneration;
      case TaskType.UI_DESIGN: return capabilities.uiDesign;
      case TaskType.API_INTEGRATION: return capabilities.apiIntegration;
      case TaskType.DATA_PROCESSING: return capabilities.dataProcessing;
      case TaskType.DOCUMENTATION: return capabilities.documentation;
      case TaskType.TESTING: return capabilities.testing;
      case TaskType.OPTIMIZATION: return capabilities.optimization;
      case TaskType.DEBUGGING: return capabilities.debugging;
      case TaskType.ARCHITECTURE: return capabilities.architecture;
      case TaskType.CONFIGURATION: return capabilities.configuration;
      default: return 0.5;
    }
  }

  private getComplexityMultiplier(complexity: TaskComplexity): number {
    switch (complexity) {
      case TaskComplexity.TRIVIAL: return 1.0;
      case TaskComplexity.SIMPLE: return 1.0;
      case TaskComplexity.MEDIUM: return 0.95;
      case TaskComplexity.COMPLEX: return 0.9;
      case TaskComplexity.EXPERT: return 0.85;
      default: return 1.0;
    }
  }

  private getHistoricalPerformanceBonus(model: LLMProvider, requirements: TaskRequirements): number {
    const key = `${model.provider}/${model.model}`;
    const history = this.performanceHistory.get(key) || [];
    
    const relevantHistory = history.filter(record => 
      record.taskType === requirements.type && 
      record.complexity === requirements.complexity
    ).slice(-10); // Last 10 relevant tasks

    if (relevantHistory.length === 0) return 0;

    const averageQuality = this.calculateAverage(
      relevantHistory.map(r => r.performance.qualityScore)
    );
    const successRate = relevantHistory.filter(r => r.performance.success).length / relevantHistory.length;

    return (averageQuality * successRate) - 0.7; // Bonus above baseline
  }

  private generateRecommendationReasoning(model: ModelMetrics, requirements: TaskRequirements): string {
    const capabilities = model.capabilities;
    const taskCapability = this.getTaskCapability(capabilities, requirements.type);
    
    const reasons: string[] = [];
    
    if (taskCapability > 0.9) {
      reasons.push(`Excellent ${requirements.type.toLowerCase()} capabilities`);
    } else if (taskCapability > 0.8) {
      reasons.push(`Strong ${requirements.type.toLowerCase()} performance`);
    }

    if (capabilities.speed > 0.8) reasons.push('Fast response times');
    if (capabilities.cost > 0.8) reasons.push('Cost efficient');
    if (capabilities.reliability > 0.9) reasons.push('Highly reliable');

    if (requirements.complexity === TaskComplexity.EXPERT && taskCapability > 0.85) {
      reasons.push('Suitable for expert-level tasks');
    }

    return reasons.join(', ') || 'General purpose model';
  }

  private trackModelSelection(model: LLMProvider, requirements: TaskRequirements) {
    // Track selection patterns for future optimization
    console.log(`Selected ${model.provider}/${model.model} for ${requirements.type} (${requirements.complexity})`);
  }

  private recalibrateModelMetrics(modelKey: string) {
    const history = this.performanceHistory.get(modelKey) || [];
    if (history.length < 10) return; // Need sufficient data

    const model = this.modelDatabase.get(modelKey);
    if (!model) return;

    const recentHistory = history.slice(-20);
    
    // Recalibrate based on recent performance
    const avgQuality = this.calculateAverage(recentHistory.map(r => r.performance.qualityScore));
    const avgSpeed = 1 - (this.calculateAverage(recentHistory.map(r => r.performance.executionTime)) / 10000); // Normalize
    const successRate = recentHistory.filter(r => r.performance.success).length / recentHistory.length;

    // Update reliability based on success rate
    model.capabilities.reliability = successRate;

    // Update other metrics with decay factor
    const decayFactor = 0.1;
    Object.keys(model.capabilities).forEach(key => {
      if (key !== 'reliability') {
        const currentValue = (model.capabilities as any)[key];
        (model.capabilities as any)[key] = currentValue * (1 - decayFactor) + avgQuality * decayFactor;
      }
    });

    model.lastUpdated = new Date();
    this.modelDatabase.set(modelKey, model);
  }

  private calculateAverage(numbers: number[]): number {
    if (numbers.length === 0) return 0;
    return numbers.reduce((sum, n) => sum + n, 0) / numbers.length;
  }
}

interface PerformanceRecord {
  timestamp: Date;
  taskType: TaskType;
  complexity: TaskComplexity;
  performance: {
    executionTime: number;
    qualityScore: number;
    cost: number;
    success: boolean;
  };
}

// Export singleton instance
export const modelSelector = new ModelSelector();