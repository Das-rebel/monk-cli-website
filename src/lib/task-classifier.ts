/**
 * TreeQuest Task Classifier
 * Intelligently categorizes development tasks for optimal model routing
 */

export enum TaskType {
  CODE_GENERATION = 'CODE_GENERATION',
  UI_DESIGN = 'UI_DESIGN',
  API_INTEGRATION = 'API_INTEGRATION',
  DATA_PROCESSING = 'DATA_PROCESSING',
  DOCUMENTATION = 'DOCUMENTATION',
  TESTING = 'TESTING',
  OPTIMIZATION = 'OPTIMIZATION',
  DEBUGGING = 'DEBUGGING',
  ARCHITECTURE = 'ARCHITECTURE',
  CONFIGURATION = 'CONFIGURATION'
}

export enum TaskComplexity {
  TRIVIAL = 'TRIVIAL',
  SIMPLE = 'SIMPLE',
  MEDIUM = 'MEDIUM',
  COMPLEX = 'COMPLEX',
  EXPERT = 'EXPERT'
}

export interface TaskClassification {
  type: TaskType;
  complexity: TaskComplexity;
  confidence: number;
  keywords: string[];
  requiredCapabilities: string[];
  estimatedTokens: number;
}

export class TaskClassifier {
  private patterns: Map<TaskType, RegExp[]>;
  private complexityIndicators: Map<TaskComplexity, string[]>;
  private capabilityMap: Map<TaskType, string[]>;

  constructor() {
    this.initializePatterns();
    this.initializeComplexityIndicators();
    this.initializeCapabilityMap();
  }

  /**
   * Classify a task description into type and complexity
   */
  async classify(description: string): Promise<TaskClassification> {
    const normalizedDescription = description.toLowerCase();
    
    // Detect task type
    const taskType = this.detectTaskType(normalizedDescription);
    
    // Determine complexity
    const complexity = this.determineComplexity(normalizedDescription, taskType);
    
    // Extract keywords
    const keywords = this.extractKeywords(normalizedDescription);
    
    // Get required capabilities
    const requiredCapabilities = this.capabilityMap.get(taskType) || [];
    
    // Estimate token count
    const estimatedTokens = this.estimateTokens(description);
    
    // Calculate confidence based on pattern matching
    const confidence = this.calculateConfidence(normalizedDescription, taskType);

    return {
      type: taskType,
      complexity,
      confidence,
      keywords,
      requiredCapabilities,
      estimatedTokens
    };
  }

  /**
   * Batch classify multiple tasks
   */
  async classifyBatch(descriptions: string[]): Promise<TaskClassification[]> {
    return Promise.all(descriptions.map(desc => this.classify(desc)));
  }

  /**
   * Get task type distribution from a list of descriptions
   */
  async analyzeTaskDistribution(descriptions: string[]) {
    const classifications = await this.classifyBatch(descriptions);
    const distribution = new Map<TaskType, number>();
    
    classifications.forEach(classification => {
      const current = distribution.get(classification.type) || 0;
      distribution.set(classification.type, current + 1);
    });

    return {
      distribution: Object.fromEntries(distribution),
      totalTasks: descriptions.length,
      averageComplexity: this.calculateAverageComplexity(classifications),
      confidenceScores: classifications.map(c => c.confidence)
    };
  }

  // Private initialization methods

  private initializePatterns() {
    this.patterns = new Map([
      [TaskType.CODE_GENERATION, [
        /create.*component/,
        /build.*function/,
        /implement.*class/,
        /write.*code/,
        /generate.*script/,
        /develop.*feature/,
        /add.*method/,
        /create.*hook/,
        /implement.*logic/,
        /build.*utility/
      ]],
      [TaskType.UI_DESIGN, [
        /style.*component/,
        /design.*interface/,
        /create.*layout/,
        /add.*animation/,
        /responsive.*design/,
        /css.*styling/,
        /tailwind.*classes/,
        /theme.*system/,
        /gradient.*background/,
        /user.*interface/
      ]],
      [TaskType.API_INTEGRATION, [
        /api.*integration/,
        /fetch.*data/,
        /rest.*endpoint/,
        /graphql.*query/,
        /http.*request/,
        /axios.*client/,
        /api.*call/,
        /endpoint.*connection/,
        /data.*fetching/,
        /backend.*integration/
      ]],
      [TaskType.DATA_PROCESSING, [
        /process.*data/,
        /transform.*json/,
        /parse.*response/,
        /filter.*array/,
        /map.*objects/,
        /sort.*collection/,
        /aggregate.*results/,
        /validate.*input/,
        /format.*output/,
        /convert.*format/
      ]],
      [TaskType.DOCUMENTATION, [
        /write.*documentation/,
        /create.*readme/,
        /add.*comments/,
        /document.*api/,
        /generate.*docs/,
        /update.*changelog/,
        /write.*guide/,
        /create.*tutorial/,
        /explain.*code/,
        /add.*jsdoc/
      ]],
      [TaskType.TESTING, [
        /write.*test/,
        /create.*spec/,
        /unit.*testing/,
        /integration.*test/,
        /e2e.*test/,
        /jest.*test/,
        /vitest.*spec/,
        /test.*coverage/,
        /mock.*data/,
        /assert.*behavior/
      ]],
      [TaskType.OPTIMIZATION, [
        /optimize.*performance/,
        /improve.*speed/,
        /reduce.*bundle/,
        /lazy.*loading/,
        /code.*splitting/,
        /memory.*optimization/,
        /cache.*strategy/,
        /seo.*optimization/,
        /lighthouse.*score/,
        /web.*vitals/
      ]],
      [TaskType.DEBUGGING, [
        /fix.*bug/,
        /debug.*issue/,
        /resolve.*error/,
        /troubleshoot.*problem/,
        /investigate.*failure/,
        /patch.*vulnerability/,
        /correct.*behavior/,
        /solve.*crash/,
        /address.*warning/,
        /repair.*functionality/
      ]],
      [TaskType.ARCHITECTURE, [
        /design.*system/,
        /architecture.*decision/,
        /system.*design/,
        /scalability.*planning/,
        /infrastructure.*setup/,
        /microservice.*design/,
        /database.*schema/,
        /api.*design/,
        /service.*architecture/,
        /design.*pattern/
      ]],
      [TaskType.CONFIGURATION, [
        /configure.*environment/,
        /setup.*build/,
        /config.*webpack/,
        /setup.*ci\/cd/,
        /configure.*eslint/,
        /setup.*typescript/,
        /config.*tailwind/,
        /environment.*variables/,
        /build.*pipeline/,
        /deployment.*config/
      ]]
    ]);
  }

  private initializeComplexityIndicators() {
    this.complexityIndicators = new Map([
      [TaskComplexity.TRIVIAL, [
        'simple', 'basic', 'quick', 'easy', 'straightforward', 'minimal'
      ]],
      [TaskComplexity.SIMPLE, [
        'create', 'add', 'update', 'modify', 'change', 'fix'
      ]],
      [TaskComplexity.MEDIUM, [
        'implement', 'build', 'develop', 'integrate', 'optimize', 'refactor'
      ]],
      [TaskComplexity.COMPLEX, [
        'architect', 'design', 'complex', 'advanced', 'sophisticated', 'enterprise'
      ]],
      [TaskComplexity.EXPERT, [
        'expert', 'critical', 'mission-critical', 'high-performance', 'scalable', 'distributed'
      ]]
    ]);
  }

  private initializeCapabilityMap() {
    this.capabilityMap = new Map([
      [TaskType.CODE_GENERATION, ['typescript', 'react', 'javascript', 'node.js', 'programming']],
      [TaskType.UI_DESIGN, ['css', 'html', 'design', 'responsive', 'animation', 'tailwind']],
      [TaskType.API_INTEGRATION, ['http', 'rest', 'graphql', 'json', 'async', 'networking']],
      [TaskType.DATA_PROCESSING, ['json', 'arrays', 'algorithms', 'data-structures', 'parsing']],
      [TaskType.DOCUMENTATION, ['markdown', 'technical-writing', 'jsdoc', 'api-docs']],
      [TaskType.TESTING, ['jest', 'vitest', 'testing-library', 'mocking', 'assertions']],
      [TaskType.OPTIMIZATION, ['performance', 'webpack', 'bundling', 'caching', 'seo']],
      [TaskType.DEBUGGING, ['debugging', 'error-handling', 'troubleshooting', 'logging']],
      [TaskType.ARCHITECTURE, ['system-design', 'patterns', 'scalability', 'architecture']],
      [TaskType.CONFIGURATION, ['build-tools', 'ci-cd', 'environment', 'deployment']]
    ]);
  }

  // Private helper methods

  private detectTaskType(description: string): TaskType {
    let bestMatch = TaskType.CODE_GENERATION; // Default
    let maxMatches = 0;

    for (const [taskType, patterns] of this.patterns) {
      const matches = patterns.filter(pattern => pattern.test(description)).length;
      if (matches > maxMatches) {
        maxMatches = matches;
        bestMatch = taskType;
      }
    }

    return bestMatch;
  }

  private determineComplexity(description: string, taskType: TaskType): TaskComplexity {
    // Check for explicit complexity indicators
    for (const [complexity, indicators] of this.complexityIndicators) {
      if (indicators.some(indicator => description.includes(indicator))) {
        return complexity;
      }
    }

    // Determine complexity based on task type and description length
    const wordCount = description.split(' ').length;
    
    if (wordCount < 5) return TaskComplexity.TRIVIAL;
    if (wordCount < 10) return TaskComplexity.SIMPLE;
    if (wordCount < 20) return TaskComplexity.MEDIUM;
    if (wordCount < 40) return TaskComplexity.COMPLEX;
    return TaskComplexity.EXPERT;
  }

  private extractKeywords(description: string): string[] {
    const stopWords = new Set(['the', 'a', 'an', 'and', 'or', 'but', 'in', 'on', 'at', 'to', 'for', 'of', 'with', 'by']);
    
    return description
      .split(/\s+/)
      .map(word => word.toLowerCase().replace(/[^\w]/g, ''))
      .filter(word => word.length > 2 && !stopWords.has(word))
      .slice(0, 10); // Top 10 keywords
  }

  private estimateTokens(description: string): number {
    // Rough estimation: ~4 characters per token for English text
    return Math.ceil(description.length / 4);
  }

  private calculateConfidence(description: string, taskType: TaskType): number {
    const patterns = this.patterns.get(taskType) || [];
    const matches = patterns.filter(pattern => pattern.test(description)).length;
    
    // Base confidence on number of pattern matches
    const baseConfidence = Math.min(matches / patterns.length, 1);
    
    // Boost confidence if multiple patterns match
    const multipleMatchBonus = matches > 1 ? 0.1 : 0;
    
    // Reduce confidence for very short or very long descriptions
    const lengthPenalty = description.length < 10 || description.length > 200 ? 0.1 : 0;
    
    return Math.max(0.1, Math.min(1.0, baseConfidence + multipleMatchBonus - lengthPenalty));
  }

  private calculateAverageComplexity(classifications: TaskClassification[]): number {
    const complexityValues = {
      [TaskComplexity.TRIVIAL]: 1,
      [TaskComplexity.SIMPLE]: 2,
      [TaskComplexity.MEDIUM]: 3,
      [TaskComplexity.COMPLEX]: 4,
      [TaskComplexity.EXPERT]: 5
    };

    const total = classifications.reduce((sum, c) => sum + complexityValues[c.complexity], 0);
    return total / classifications.length;
  }
}

// Export singleton instance
export const taskClassifier = new TaskClassifier();