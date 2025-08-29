/**
 * TreeQuest Task-Specific LLM Routing System
 * Intelligently routes development tasks to optimal models for maximum speed and quality
 */

import { TaskClassifier, TaskType, TaskComplexity } from './task-classifier';
import { ModelSelector, LLMProvider } from './model-selector';
import { ParallelExecutor } from './parallel-executor';
import { PerformanceTracker } from './performance-tracker';

export interface TreeQuestTask {
  id: string;
  description: string;
  type?: TaskType;
  complexity?: TaskComplexity;
  dependencies?: string[];
  priority?: 'low' | 'medium' | 'high' | 'critical';
  maxExecutionTime?: number;
  requiredCapabilities?: string[];
}

export interface TreeQuestResult {
  taskId: string;
  success: boolean;
  output: string;
  model: LLMProvider;
  executionTime: number;
  cost: number;
  qualityScore: number;
  error?: string;
}

export interface RouterConfig {
  maxParallelTasks: number;
  enableCaching: boolean;
  performanceOptimization: boolean;
  fallbackStrategy: 'best_available' | 'cost_optimized' | 'speed_optimized';
  debugMode: boolean;
}

export class TreeQuestRouter {
  private classifier: TaskClassifier;
  private modelSelector: ModelSelector;
  private parallelExecutor: ParallelExecutor;
  private performanceTracker: PerformanceTracker;
  private config: RouterConfig;

  constructor(config: Partial<RouterConfig> = {}) {
    this.config = {
      maxParallelTasks: 4,
      enableCaching: true,
      performanceOptimization: true,
      fallbackStrategy: 'best_available',
      debugMode: false,
      ...config
    };

    this.classifier = new TaskClassifier();
    this.modelSelector = new ModelSelector();
    this.parallelExecutor = new ParallelExecutor(this.config.maxParallelTasks);
    this.performanceTracker = new PerformanceTracker();
  }

  /**
   * Execute a single task with optimal model routing
   */
  async executeTask(task: TreeQuestTask): Promise<TreeQuestResult> {
    const startTime = Date.now();
    
    try {
      // Classify task if not already classified
      if (!task.type || !task.complexity) {
        const classification = await this.classifier.classify(task.description);
        task.type = classification.type;
        task.complexity = classification.complexity;
      }

      // Select optimal model for this task
      const selectedModel = await this.modelSelector.selectOptimalModel({
        type: task.type!,
        complexity: task.complexity!,
        requirements: task.requiredCapabilities || []
      });

      if (this.config.debugMode) {
        console.log(`🎯 Task ${task.id}: ${task.type} (${task.complexity}) → ${selectedModel.provider}/${selectedModel.model}`);
      }

      // Execute task with selected model
      const output = await this.executeWithModel(task, selectedModel);
      
      const executionTime = Date.now() - startTime;
      const result: TreeQuestResult = {
        taskId: task.id,
        success: true,
        output,
        model: selectedModel,
        executionTime,
        cost: this.calculateCost(selectedModel, output.length),
        qualityScore: await this.assessQuality(task, output)
      };

      // Track performance for future optimization
      await this.performanceTracker.recordExecution(task, selectedModel, result);

      return result;

    } catch (error) {
      const executionTime = Date.now() - startTime;
      return {
        taskId: task.id,
        success: false,
        output: '',
        model: { provider: 'none', model: 'none' },
        executionTime,
        cost: 0,
        qualityScore: 0,
        error: error instanceof Error ? error.message : String(error)
      };
    }
  }

  /**
   * Execute multiple tasks in parallel with intelligent dependency resolution
   */
  async executeTasksParallel(tasks: TreeQuestTask[]): Promise<TreeQuestResult[]> {
    const startTime = Date.now();
    
    if (this.config.debugMode) {
      console.log(`🚀 TreeQuest Router: Executing ${tasks.length} tasks in parallel`);
    }

    try {
      // Resolve task dependencies and create execution graph
      const executionPlan = this.resolveDependencies(tasks);
      
      // Execute tasks in parallel batches
      const results = await this.parallelExecutor.executeBatches(
        executionPlan,
        async (task: TreeQuestTask) => await this.executeTask(task)
      );

      const totalTime = Date.now() - startTime;
      const successCount = results.filter(r => r.success).length;
      const totalCost = results.reduce((sum, r) => sum + r.cost, 0);

      if (this.config.debugMode) {
        console.log(`✅ Parallel execution complete: ${successCount}/${tasks.length} success, ${totalTime}ms, $${totalCost.toFixed(6)}`);
      }

      return results;

    } catch (error) {
      console.error('TreeQuest parallel execution failed:', error);
      // Return failure results for all tasks
      return tasks.map(task => ({
        taskId: task.id,
        success: false,
        output: '',
        model: { provider: 'none', model: 'none' },
        executionTime: 0,
        cost: 0,
        qualityScore: 0,
        error: error instanceof Error ? error.message : String(error)
      }));
    }
  }

  /**
   * Get performance analytics and optimization suggestions
   */
  async getPerformanceAnalytics() {
    return {
      taskStats: await this.performanceTracker.getTaskTypeStats(),
      modelPerformance: await this.performanceTracker.getModelPerformanceStats(),
      costAnalysis: await this.performanceTracker.getCostAnalysis(),
      optimizationSuggestions: await this.generateOptimizationSuggestions()
    };
  }

  /**
   * Update router configuration for optimization
   */
  updateConfig(newConfig: Partial<RouterConfig>) {
    this.config = { ...this.config, ...newConfig };
    this.parallelExecutor.updateMaxConcurrency(this.config.maxParallelTasks);
  }

  // Private helper methods

  private async executeWithModel(task: TreeQuestTask, model: LLMProvider): Promise<string> {
    // This would integrate with actual LLM APIs
    // For now, return simulated execution
    await new Promise(resolve => setTimeout(resolve, Math.random() * 2000 + 1000));
    
    return `Task ${task.id} completed by ${model.provider}/${model.model}: ${task.description}`;
  }

  private resolveDependencies(tasks: TreeQuestTask[]): TreeQuestTask[][] {
    // Simplified dependency resolution - returns batches of independent tasks
    const taskMap = new Map(tasks.map(t => [t.id, t]));
    const batches: TreeQuestTask[][] = [];
    const completed = new Set<string>();
    const remaining = new Set(tasks.map(t => t.id));

    while (remaining.size > 0) {
      const currentBatch: TreeQuestTask[] = [];
      
      for (const taskId of remaining) {
        const task = taskMap.get(taskId)!;
        const dependencies = task.dependencies || [];
        
        // Check if all dependencies are completed
        if (dependencies.every(dep => completed.has(dep))) {
          currentBatch.push(task);
        }
      }

      if (currentBatch.length === 0) {
        // Circular dependency or orphaned tasks - add remaining tasks anyway
        remaining.forEach(taskId => currentBatch.push(taskMap.get(taskId)!));
      }

      batches.push(currentBatch);
      currentBatch.forEach(task => {
        completed.add(task.id);
        remaining.delete(task.id);
      });
    }

    return batches;
  }

  private calculateCost(model: LLMProvider, outputLength: number): number {
    // Simplified cost calculation based on model and output length
    const baseCosts: Record<string, number> = {
      'openai/gpt-4-turbo': 0.00003,
      'anthropic/claude-sonnet': 0.000015,
      'google/gemini-pro': 0.00001,
      'groq/llama-70b': 0.000005,
      'local/model': 0
    };

    const modelKey = `${model.provider}/${model.model}`;
    const baseCost = baseCosts[modelKey] || 0.00002;
    return baseCost * Math.ceil(outputLength / 1000); // Cost per 1K characters
  }

  private async assessQuality(task: TreeQuestTask, output: string): Promise<number> {
    // Simplified quality assessment - in production this would be more sophisticated
    let score = 0.8; // Base score

    // Check output length (not too short, not too verbose)
    if (output.length > 100 && output.length < 5000) score += 0.1;
    
    // Check for common quality indicators
    if (output.includes('```')) score += 0.05; // Code formatting
    if (output.includes('//') || output.includes('/*')) score += 0.05; // Comments
    if (!output.includes('TODO') && !output.includes('FIXME')) score += 0.05; // Completeness

    return Math.min(score, 1.0);
  }

  private async generateOptimizationSuggestions(): Promise<string[]> {
    const stats = await this.performanceTracker.getModelPerformanceStats();
    const suggestions: string[] = [];

    // Analyze performance patterns and suggest optimizations
    if (stats.averageExecutionTime > 5000) {
      suggestions.push('Consider using faster models for simple tasks');
    }
    
    if (stats.totalCost > 1.0) {
      suggestions.push('Switch to more cost-effective models for non-critical tasks');
    }

    if (stats.successRate < 0.9) {
      suggestions.push('Review task classification accuracy and model selection criteria');
    }

    return suggestions;
  }
}

// Export default instance for easy usage
export const treeQuestRouter = new TreeQuestRouter({
  debugMode: process.env.NODE_ENV === 'development'
});