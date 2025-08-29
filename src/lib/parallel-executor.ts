/**
 * TreeQuest Parallel Executor
 * Manages concurrent task execution with dependency resolution and resource optimization
 */

export interface ExecutionTask<T = any> {
  id: string;
  execute: () => Promise<T>;
  dependencies?: string[];
  priority?: number;
  maxRetries?: number;
  timeout?: number;
}

export interface ExecutionResult<T = any> {
  id: string;
  result?: T;
  error?: Error;
  executionTime: number;
  retryCount: number;
  success: boolean;
}

export interface ExecutionStats {
  totalTasks: number;
  completedTasks: number;
  failedTasks: number;
  totalExecutionTime: number;
  averageExecutionTime: number;
  concurrencyUtilization: number;
  successRate: number;
}

export class ParallelExecutor {
  private maxConcurrency: number;
  private activeExecutions: Set<string>;
  private executionQueue: ExecutionTask[];
  private completedTasks: Map<string, ExecutionResult>;
  private stats: ExecutionStats;

  constructor(maxConcurrency: number = 4) {
    this.maxConcurrency = maxConcurrency;
    this.activeExecutions = new Set();
    this.executionQueue = [];
    this.completedTasks = new Map();
    this.initializeStats();
  }

  /**
   * Execute tasks in batches respecting dependencies
   */
  async executeBatches<T>(
    taskBatches: ExecutionTask[][],
    taskExecutor?: (task: ExecutionTask) => Promise<T>
  ): Promise<ExecutionResult<T>[]> {
    const startTime = Date.now();
    const allResults: ExecutionResult<T>[] = [];

    for (let i = 0; i < taskBatches.length; i++) {
      const batch = taskBatches[i];
      console.log(`🔄 Executing batch ${i + 1}/${taskBatches.length} with ${batch.length} tasks`);

      const batchResults = await this.executeParallel(batch, taskExecutor);
      allResults.push(...batchResults);

      // Update completed tasks for dependency resolution
      batchResults.forEach(result => {
        this.completedTasks.set(result.id, result);
      });
    }

    this.updateExecutionStats(allResults, Date.now() - startTime);
    return allResults;
  }

  /**
   * Execute multiple tasks in parallel with concurrency control
   */
  async executeParallel<T>(
    tasks: ExecutionTask[],
    taskExecutor?: (task: ExecutionTask) => Promise<T>
  ): Promise<ExecutionResult<T>[]> {
    const results: ExecutionResult<T>[] = [];
    const taskQueue = [...tasks];
    const activePromises: Promise<ExecutionResult<T>>[] = [];

    while (taskQueue.length > 0 || activePromises.length > 0) {
      // Start new tasks up to concurrency limit
      while (taskQueue.length > 0 && activePromises.length < this.maxConcurrency) {
        const task = taskQueue.shift()!;
        const promise = this.executeTask(task, taskExecutor);
        activePromises.push(promise);
      }

      // Wait for at least one task to complete
      if (activePromises.length > 0) {
        const result = await Promise.race(activePromises);
        results.push(result);

        // Remove completed promise from active list
        const index = activePromises.findIndex(p => p === Promise.resolve(result));
        if (index > -1) {
          activePromises.splice(index, 1);
        }
      }
    }

    return results;
  }

  /**
   * Execute a single task with retry logic and timeout
   */
  async executeTask<T>(
    task: ExecutionTask,
    taskExecutor?: (task: ExecutionTask) => Promise<T>
  ): Promise<ExecutionResult<T>> {
    const startTime = Date.now();
    const maxRetries = task.maxRetries || 2;
    const timeout = task.timeout || 30000; // 30 seconds default
    let retryCount = 0;
    let lastError: Error | undefined;

    this.activeExecutions.add(task.id);

    while (retryCount <= maxRetries) {
      try {
        // Execute task with timeout
        const execution = taskExecutor ? taskExecutor(task) : task.execute();
        const result = await this.withTimeout(execution, timeout);

        this.activeExecutions.delete(task.id);
        
        return {
          id: task.id,
          result,
          executionTime: Date.now() - startTime,
          retryCount,
          success: true
        };

      } catch (error) {
        lastError = error instanceof Error ? error : new Error(String(error));
        retryCount++;

        if (retryCount <= maxRetries) {
          console.warn(`⚠️ Task ${task.id} failed, retrying (${retryCount}/${maxRetries}): ${lastError.message}`);
          await this.delay(Math.pow(2, retryCount) * 1000); // Exponential backoff
        }
      }
    }

    this.activeExecutions.delete(task.id);

    return {
      id: task.id,
      error: lastError,
      executionTime: Date.now() - startTime,
      retryCount,
      success: false
    };
  }

  /**
   * Update concurrency limit dynamically
   */
  updateMaxConcurrency(newLimit: number) {
    this.maxConcurrency = Math.max(1, Math.min(newLimit, 10)); // Clamp between 1-10
    console.log(`🔧 Updated max concurrency to ${this.maxConcurrency}`);
  }

  /**
   * Get current execution statistics
   */
  getExecutionStats(): ExecutionStats {
    return { ...this.stats };
  }

  /**
   * Get currently active executions
   */
  getActiveExecutions(): string[] {
    return Array.from(this.activeExecutions);
  }

  /**
   * Clear execution history and reset stats
   */
  reset() {
    this.activeExecutions.clear();
    this.executionQueue = [];
    this.completedTasks.clear();
    this.initializeStats();
  }

  /**
   * Optimize concurrency based on system performance
   */
  async optimizeConcurrency(systemLoad: number = 0.5) {
    // Simple adaptive concurrency based on system load
    const optimalConcurrency = Math.floor(
      this.maxConcurrency * (1 - systemLoad * 0.5)
    );
    
    this.updateMaxConcurrency(Math.max(1, optimalConcurrency));
  }

  /**
   * Execute tasks with priority ordering
   */
  async executeWithPriority<T>(
    tasks: ExecutionTask[],
    taskExecutor?: (task: ExecutionTask) => Promise<T>
  ): Promise<ExecutionResult<T>[]> {
    // Sort tasks by priority (higher priority first)
    const sortedTasks = tasks.sort((a, b) => (b.priority || 0) - (a.priority || 0));
    
    return this.executeParallel(sortedTasks, taskExecutor);
  }

  /**
   * Execute tasks with resource monitoring
   */
  async executeWithMonitoring<T>(
    tasks: ExecutionTask[],
    taskExecutor?: (task: ExecutionTask) => Promise<T>,
    onProgress?: (completed: number, total: number, stats: ExecutionStats) => void
  ): Promise<ExecutionResult<T>[]> {
    const totalTasks = tasks.length;
    let completed = 0;

    const monitoredExecutor = async (task: ExecutionTask) => {
      const result = taskExecutor ? await taskExecutor(task) : await task.execute();
      completed++;
      
      if (onProgress) {
        onProgress(completed, totalTasks, this.getExecutionStats());
      }
      
      return result;
    };

    return this.executeParallel(tasks, monitoredExecutor);
  }

  // Private helper methods

  private async withTimeout<T>(promise: Promise<T>, timeoutMs: number): Promise<T> {
    return Promise.race([
      promise,
      new Promise<never>((_, reject) => 
        setTimeout(() => reject(new Error(`Task timed out after ${timeoutMs}ms`)), timeoutMs)
      )
    ]);
  }

  private delay(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  private initializeStats() {
    this.stats = {
      totalTasks: 0,
      completedTasks: 0,
      failedTasks: 0,
      totalExecutionTime: 0,
      averageExecutionTime: 0,
      concurrencyUtilization: 0,
      successRate: 0
    };
  }

  private updateExecutionStats<T>(results: ExecutionResult<T>[], totalTime: number) {
    const successfulTasks = results.filter(r => r.success);
    const failedTasks = results.filter(r => !r.success);

    this.stats = {
      totalTasks: results.length,
      completedTasks: successfulTasks.length,
      failedTasks: failedTasks.length,
      totalExecutionTime: totalTime,
      averageExecutionTime: results.length > 0 ? totalTime / results.length : 0,
      concurrencyUtilization: this.calculateConcurrencyUtilization(results, totalTime),
      successRate: results.length > 0 ? successfulTasks.length / results.length : 0
    };
  }

  private calculateConcurrencyUtilization<T>(results: ExecutionResult<T>[], totalTime: number): number {
    if (totalTime === 0 || results.length === 0) return 0;

    const totalTaskTime = results.reduce((sum, r) => sum + r.executionTime, 0);
    const maxPossibleTime = totalTime * this.maxConcurrency;
    
    return Math.min(totalTaskTime / maxPossibleTime, 1);
  }
}

/**
 * Utility class for building execution tasks
 */
export class TaskBuilder {
  private task: Partial<ExecutionTask> = {};

  static create(id: string): TaskBuilder {
    const builder = new TaskBuilder();
    builder.task.id = id;
    return builder;
  }

  execute<T>(executor: () => Promise<T>): TaskBuilder {
    this.task.execute = executor;
    return this;
  }

  dependsOn(...dependencies: string[]): TaskBuilder {
    this.task.dependencies = dependencies;
    return this;
  }

  priority(level: number): TaskBuilder {
    this.task.priority = level;
    return this;
  }

  maxRetries(count: number): TaskBuilder {
    this.task.maxRetries = count;
    return this;
  }

  timeout(ms: number): TaskBuilder {
    this.task.timeout = ms;
    return this;
  }

  build(): ExecutionTask {
    if (!this.task.id || !this.task.execute) {
      throw new Error('Task must have an id and execute function');
    }
    return this.task as ExecutionTask;
  }
}

// Export default instance
export const parallelExecutor = new ParallelExecutor();