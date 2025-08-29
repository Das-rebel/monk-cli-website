/**
 * TreeQuest Performance Tracker
 * Monitors and analyzes model performance across different task types
 */

import { TaskType, TaskComplexity } from './task-classifier';
import { LLMProvider } from './model-selector';

export interface PerformanceMetric {
  executionTime: number;
  qualityScore: number;
  cost: number;
  success: boolean;
  tokenCount?: number;
  memoryUsage?: number;
}

export interface TaskExecution {
  id: string;
  timestamp: Date;
  taskType: TaskType;
  complexity: TaskComplexity;
  model: LLMProvider;
  metrics: PerformanceMetric;
  description?: string;
  metadata?: Record<string, any>;
}

export interface ModelPerformanceStats {
  model: LLMProvider;
  totalExecutions: number;
  averageExecutionTime: number;
  averageQualityScore: number;
  averageCost: number;
  successRate: number;
  taskTypeBreakdown: Record<TaskType, {
    count: number;
    avgQuality: number;
    avgTime: number;
    successRate: number;
  }>;
  complexityBreakdown: Record<TaskComplexity, {
    count: number;
    avgQuality: number;
    avgTime: number;
    successRate: number;
  }>;
  performanceTrend: Array<{
    timestamp: Date;
    qualityScore: number;
    executionTime: number;
  }>;
}

export interface SystemPerformanceMetrics {
  totalExecutions: number;
  averageExecutionTime: number;
  averageQualityScore: number;
  totalCost: number;
  overallSuccessRate: number;
  modelComparison: Record<string, ModelPerformanceStats>;
  taskTypeAnalysis: Record<TaskType, {
    count: number;
    bestPerformingModel: string;
    worstPerformingModel: string;
    avgQualityAcrossModels: number;
  }>;
  performanceOptimizationSuggestions: string[];
}

export class PerformanceTracker {
  private executions: TaskExecution[];
  private maxHistorySize: number;
  private performanceThresholds: {
    minQualityScore: number;
    maxExecutionTime: number;
    maxCostPerTask: number;
  };

  constructor(maxHistorySize: number = 1000) {
    this.executions = [];
    this.maxHistorySize = maxHistorySize;
    this.performanceThresholds = {
      minQualityScore: 0.7,
      maxExecutionTime: 10000, // 10 seconds
      maxCostPerTask: 0.01 // $0.01
    };
  }

  /**
   * Record a task execution with performance metrics
   */
  async recordExecution(
    task: { id: string; type: TaskType; complexity: TaskComplexity; description?: string },
    model: LLMProvider,
    result: { executionTime: number; qualityScore: number; cost: number; success: boolean }
  ): Promise<void> {
    const execution: TaskExecution = {
      id: task.id,
      timestamp: new Date(),
      taskType: task.type,
      complexity: task.complexity,
      model,
      metrics: {
        executionTime: result.executionTime,
        qualityScore: result.qualityScore,
        cost: result.cost,
        success: result.success
      },
      description: task.description
    };

    this.executions.push(execution);

    // Maintain history size limit
    if (this.executions.length > this.maxHistorySize) {
      this.executions = this.executions.slice(-this.maxHistorySize);
    }

    // Log performance anomalies
    this.detectPerformanceAnomalies(execution);
  }

  /**
   * Get comprehensive performance statistics for all models
   */
  async getSystemPerformanceMetrics(): Promise<SystemPerformanceMetrics> {
    const modelStats = await this.getModelPerformanceStats();
    const taskTypeStats = this.getTaskTypeAnalysis();
    
    return {
      totalExecutions: this.executions.length,
      averageExecutionTime: this.calculateAverageExecutionTime(),
      averageQualityScore: this.calculateAverageQualityScore(),
      totalCost: this.calculateTotalCost(),
      overallSuccessRate: this.calculateOverallSuccessRate(),
      modelComparison: modelStats,
      taskTypeAnalysis: taskTypeStats,
      performanceOptimizationSuggestions: await this.generateOptimizationSuggestions()
    };
  }

  /**
   * Get detailed performance stats for each model
   */
  async getModelPerformanceStats(): Promise<Record<string, ModelPerformanceStats>> {
    const modelStats: Record<string, ModelPerformanceStats> = {};
    const modelGroups = this.groupExecutionsByModel();

    for (const [modelKey, executions] of modelGroups) {
      const stats = this.calculateModelStats(executions);
      modelStats[modelKey] = stats;
    }

    return modelStats;
  }

  /**
   * Get performance stats for a specific task type
   */
  async getTaskTypeStats(): Promise<Record<TaskType, any>> {
    const taskGroups = this.groupExecutionsByTaskType();
    const stats: Record<TaskType, any> = {} as any;

    for (const [taskType, executions] of taskGroups) {
      stats[taskType] = {
        totalExecutions: executions.length,
        averageQualityScore: this.average(executions.map(e => e.metrics.qualityScore)),
        averageExecutionTime: this.average(executions.map(e => e.metrics.executionTime)),
        averageCost: this.average(executions.map(e => e.metrics.cost)),
        successRate: executions.filter(e => e.metrics.success).length / executions.length,
        modelBreakdown: this.getModelBreakdownForTaskType(executions),
        performanceTrend: this.getPerformanceTrend(executions)
      };
    }

    return stats;
  }

  /**
   * Get cost analysis and breakdown
   */
  async getCostAnalysis() {
    const totalCost = this.calculateTotalCost();
    const costByModel = this.getCostByModel();
    const costByTaskType = this.getCostByTaskType();
    const costTrend = this.getCostTrend();

    return {
      totalCost,
      averageCostPerTask: totalCost / Math.max(this.executions.length, 1),
      costByModel,
      costByTaskType,
      costTrend,
      costOptimizationOpportunities: this.identifyCostOptimizations()
    };
  }

  /**
   * Get performance comparison between models for specific task types
   */
  async compareModelsForTaskType(taskType: TaskType): Promise<Array<{
    model: string;
    qualityScore: number;
    executionTime: number;
    cost: number;
    successRate: number;
    sampleSize: number;
  }>> {
    const taskExecutions = this.executions.filter(e => e.taskType === taskType);
    const modelGroups = this.groupByModel(taskExecutions);

    return Array.from(modelGroups.entries()).map(([modelKey, executions]) => ({
      model: modelKey,
      qualityScore: this.average(executions.map(e => e.metrics.qualityScore)),
      executionTime: this.average(executions.map(e => e.metrics.executionTime)),
      cost: this.average(executions.map(e => e.metrics.cost)),
      successRate: executions.filter(e => e.metrics.success).length / executions.length,
      sampleSize: executions.length
    })).sort((a, b) => b.qualityScore - a.qualityScore);
  }

  /**
   * Get performance benchmarks and recommendations
   */
  async getPerformanceBenchmarks() {
    const recentExecutions = this.getRecentExecutions(100); // Last 100 executions
    
    return {
      benchmarks: {
        p50ExecutionTime: this.percentile(recentExecutions.map(e => e.metrics.executionTime), 0.5),
        p90ExecutionTime: this.percentile(recentExecutions.map(e => e.metrics.executionTime), 0.9),
        p95ExecutionTime: this.percentile(recentExecutions.map(e => e.metrics.executionTime), 0.95),
        medianQualityScore: this.percentile(recentExecutions.map(e => e.metrics.qualityScore), 0.5),
        medianCost: this.percentile(recentExecutions.map(e => e.metrics.cost), 0.5)
      },
      recommendations: await this.generatePerformanceRecommendations(),
      alerts: this.generatePerformanceAlerts()
    };
  }

  /**
   * Export performance data for analysis
   */
  exportData(format: 'json' | 'csv' = 'json') {
    if (format === 'json') {
      return JSON.stringify(this.executions, null, 2);
    } else {
      return this.convertToCSV();
    }
  }

  // Private helper methods

  private groupExecutionsByModel(): Map<string, TaskExecution[]> {
    const groups = new Map<string, TaskExecution[]>();
    
    this.executions.forEach(execution => {
      const key = `${execution.model.provider}/${execution.model.model}`;
      if (!groups.has(key)) {
        groups.set(key, []);
      }
      groups.get(key)!.push(execution);
    });

    return groups;
  }

  private groupExecutionsByTaskType(): Map<TaskType, TaskExecution[]> {
    const groups = new Map<TaskType, TaskExecution[]>();
    
    this.executions.forEach(execution => {
      if (!groups.has(execution.taskType)) {
        groups.set(execution.taskType, []);
      }
      groups.get(execution.taskType)!.push(execution);
    });

    return groups;
  }

  private groupByModel(executions: TaskExecution[]): Map<string, TaskExecution[]> {
    const groups = new Map<string, TaskExecution[]>();
    
    executions.forEach(execution => {
      const key = `${execution.model.provider}/${execution.model.model}`;
      if (!groups.has(key)) {
        groups.set(key, []);
      }
      groups.get(key)!.push(execution);
    });

    return groups;
  }

  private calculateModelStats(executions: TaskExecution[]): ModelPerformanceStats {
    if (executions.length === 0) {
      throw new Error('No executions provided for model stats calculation');
    }

    const model = executions[0].model;
    const taskTypeBreakdown: Record<TaskType, any> = {} as any;
    const complexityBreakdown: Record<TaskComplexity, any> = {} as any;

    // Calculate task type breakdown
    Object.values(TaskType).forEach(taskType => {
      const taskExecutions = executions.filter(e => e.taskType === taskType);
      if (taskExecutions.length > 0) {
        taskTypeBreakdown[taskType] = {
          count: taskExecutions.length,
          avgQuality: this.average(taskExecutions.map(e => e.metrics.qualityScore)),
          avgTime: this.average(taskExecutions.map(e => e.metrics.executionTime)),
          successRate: taskExecutions.filter(e => e.metrics.success).length / taskExecutions.length
        };
      }
    });

    // Calculate complexity breakdown
    Object.values(TaskComplexity).forEach(complexity => {
      const complexityExecutions = executions.filter(e => e.complexity === complexity);
      if (complexityExecutions.length > 0) {
        complexityBreakdown[complexity] = {
          count: complexityExecutions.length,
          avgQuality: this.average(complexityExecutions.map(e => e.metrics.qualityScore)),
          avgTime: this.average(complexityExecutions.map(e => e.metrics.executionTime)),
          successRate: complexityExecutions.filter(e => e.metrics.success).length / complexityExecutions.length
        };
      }
    });

    return {
      model,
      totalExecutions: executions.length,
      averageExecutionTime: this.average(executions.map(e => e.metrics.executionTime)),
      averageQualityScore: this.average(executions.map(e => e.metrics.qualityScore)),
      averageCost: this.average(executions.map(e => e.metrics.cost)),
      successRate: executions.filter(e => e.metrics.success).length / executions.length,
      taskTypeBreakdown,
      complexityBreakdown,
      performanceTrend: executions.slice(-20).map(e => ({
        timestamp: e.timestamp,
        qualityScore: e.metrics.qualityScore,
        executionTime: e.metrics.executionTime
      }))
    };
  }

  private getTaskTypeAnalysis(): Record<TaskType, any> {
    const analysis: Record<TaskType, any> = {} as any;
    const taskGroups = this.groupExecutionsByTaskType();

    for (const [taskType, executions] of taskGroups) {
      const modelPerformance = this.groupByModel(executions);
      const modelStats = Array.from(modelPerformance.entries()).map(([model, execs]) => ({
        model,
        avgQuality: this.average(execs.map(e => e.metrics.qualityScore))
      }));

      modelStats.sort((a, b) => b.avgQuality - a.avgQuality);

      analysis[taskType] = {
        count: executions.length,
        bestPerformingModel: modelStats[0]?.model || 'N/A',
        worstPerformingModel: modelStats[modelStats.length - 1]?.model || 'N/A',
        avgQualityAcrossModels: this.average(executions.map(e => e.metrics.qualityScore))
      };
    }

    return analysis;
  }

  private calculateAverageExecutionTime(): number {
    return this.average(this.executions.map(e => e.metrics.executionTime));
  }

  private calculateAverageQualityScore(): number {
    return this.average(this.executions.map(e => e.metrics.qualityScore));
  }

  private calculateTotalCost(): number {
    return this.executions.reduce((sum, e) => sum + e.metrics.cost, 0);
  }

  private calculateOverallSuccessRate(): number {
    if (this.executions.length === 0) return 0;
    return this.executions.filter(e => e.metrics.success).length / this.executions.length;
  }

  private getCostByModel(): Record<string, number> {
    const costByModel: Record<string, number> = {};
    
    this.executions.forEach(execution => {
      const key = `${execution.model.provider}/${execution.model.model}`;
      costByModel[key] = (costByModel[key] || 0) + execution.metrics.cost;
    });

    return costByModel;
  }

  private getCostByTaskType(): Record<TaskType, number> {
    const costByTaskType: Record<TaskType, number> = {} as any;
    
    this.executions.forEach(execution => {
      costByTaskType[execution.taskType] = (costByTaskType[execution.taskType] || 0) + execution.metrics.cost;
    });

    return costByTaskType;
  }

  private getCostTrend(): Array<{ timestamp: Date; cost: number }> {
    return this.executions.slice(-50).map(e => ({
      timestamp: e.timestamp,
      cost: e.metrics.cost
    }));
  }

  private getModelBreakdownForTaskType(executions: TaskExecution[]): Record<string, any> {
    const modelGroups = this.groupByModel(executions);
    const breakdown: Record<string, any> = {};

    for (const [modelKey, modelExecutions] of modelGroups) {
      breakdown[modelKey] = {
        count: modelExecutions.length,
        avgQuality: this.average(modelExecutions.map(e => e.metrics.qualityScore)),
        successRate: modelExecutions.filter(e => e.metrics.success).length / modelExecutions.length
      };
    }

    return breakdown;
  }

  private getPerformanceTrend(executions: TaskExecution[]): Array<{ timestamp: Date; qualityScore: number }> {
    return executions.slice(-20).map(e => ({
      timestamp: e.timestamp,
      qualityScore: e.metrics.qualityScore
    }));
  }

  private getRecentExecutions(count: number): TaskExecution[] {
    return this.executions.slice(-count);
  }

  private detectPerformanceAnomalies(execution: TaskExecution) {
    const thresholds = this.performanceThresholds;
    const anomalies: string[] = [];

    if (execution.metrics.qualityScore < thresholds.minQualityScore) {
      anomalies.push(`Low quality score: ${execution.metrics.qualityScore.toFixed(2)}`);
    }

    if (execution.metrics.executionTime > thresholds.maxExecutionTime) {
      anomalies.push(`High execution time: ${execution.metrics.executionTime}ms`);
    }

    if (execution.metrics.cost > thresholds.maxCostPerTask) {
      anomalies.push(`High cost: $${execution.metrics.cost.toFixed(4)}`);
    }

    if (anomalies.length > 0) {
      console.warn(`⚠️ Performance anomalies detected for task ${execution.id}:`, anomalies);
    }
  }

  private async generateOptimizationSuggestions(): Promise<string[]> {
    const suggestions: string[] = [];
    const recentExecutions = this.getRecentExecutions(50);
    
    // Analyze execution time patterns
    const avgExecutionTime = this.average(recentExecutions.map(e => e.metrics.executionTime));
    if (avgExecutionTime > 5000) {
      suggestions.push('Consider using faster models for time-sensitive tasks');
    }

    // Analyze cost patterns
    const totalRecentCost = recentExecutions.reduce((sum, e) => sum + e.metrics.cost, 0);
    if (totalRecentCost > 0.5) {
      suggestions.push('Evaluate switching to more cost-effective models for non-critical tasks');
    }

    // Analyze success rates by model
    const modelGroups = this.groupByModel(recentExecutions);
    for (const [modelKey, executions] of modelGroups) {
      const successRate = executions.filter(e => e.metrics.success).length / executions.length;
      if (successRate < 0.8 && executions.length >= 5) {
        suggestions.push(`Model ${modelKey} has low success rate (${(successRate * 100).toFixed(1)}%) - consider alternatives`);
      }
    }

    return suggestions;
  }

  private async generatePerformanceRecommendations(): Promise<string[]> {
    // Generate specific performance recommendations based on data patterns
    return [
      'Consider parallel execution for independent tasks',
      'Use caching for repeated similar tasks',
      'Implement task batching for efficiency',
      'Monitor model performance trends regularly'
    ];
  }

  private generatePerformanceAlerts(): string[] {
    const alerts: string[] = [];
    const recentExecutions = this.getRecentExecutions(20);
    
    const recentSuccessRate = recentExecutions.filter(e => e.metrics.success).length / Math.max(recentExecutions.length, 1);
    if (recentSuccessRate < 0.7) {
      alerts.push(`Low recent success rate: ${(recentSuccessRate * 100).toFixed(1)}%`);
    }

    const recentAvgQuality = this.average(recentExecutions.map(e => e.metrics.qualityScore));
    if (recentAvgQuality < 0.6) {
      alerts.push(`Low recent quality score: ${recentAvgQuality.toFixed(2)}`);
    }

    return alerts;
  }

  private identifyCostOptimizations(): string[] {
    const optimizations: string[] = [];
    const costByModel = this.getCostByModel();
    
    // Identify high-cost models that might have cheaper alternatives
    const sortedCosts = Object.entries(costByModel).sort(([,a], [,b]) => b - a);
    if (sortedCosts.length > 0 && sortedCosts[0][1] > 0.1) {
      optimizations.push(`Consider alternatives to ${sortedCosts[0][0]} (highest cost: $${sortedCosts[0][1].toFixed(4)})`);
    }

    return optimizations;
  }

  private convertToCSV(): string {
    const headers = ['id', 'timestamp', 'taskType', 'complexity', 'model', 'executionTime', 'qualityScore', 'cost', 'success'];
    const rows = this.executions.map(e => [
      e.id,
      e.timestamp.toISOString(),
      e.taskType,
      e.complexity,
      `${e.model.provider}/${e.model.model}`,
      e.metrics.executionTime,
      e.metrics.qualityScore,
      e.metrics.cost,
      e.metrics.success
    ]);

    return [headers, ...rows].map(row => row.join(',')).join('\n');
  }

  private average(numbers: number[]): number {
    if (numbers.length === 0) return 0;
    return numbers.reduce((sum, n) => sum + n, 0) / numbers.length;
  }

  private percentile(numbers: number[], p: number): number {
    if (numbers.length === 0) return 0;
    const sorted = [...numbers].sort((a, b) => a - b);
    const index = Math.ceil(sorted.length * p) - 1;
    return sorted[Math.max(0, index)];
  }
}

// Export singleton instance
export const performanceTracker = new PerformanceTracker();