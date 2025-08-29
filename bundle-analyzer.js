#!/usr/bin/env node

/**
 * Bundle Analyzer - TreeQuest Architecture Track
 * Analyzes Next.js bundle size and provides optimization recommendations
 */

const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

class BundleAnalyzer {
  constructor() {
    this.buildDir = '.next';
    this.thresholds = {
      pageSize: 200 * 1024, // 200KB
      chunkSize: 100 * 1024, // 100KB
      totalSize: 500 * 1024, // 500KB
    };
  }

  async analyze() {
    console.log('🔍 Analyzing Next.js bundle...\n');

    try {
      // Check if build exists
      if (!fs.existsSync(this.buildDir)) {
        console.log('❌ Build directory not found. Running build first...');
        execSync('npm run build', { stdio: 'inherit' });
      }

      await this.analyzeBundleSize();
      await this.analyzePages();
      await this.analyzeChunks();
      await this.generateRecommendations();

    } catch (error) {
      console.error('❌ Bundle analysis failed:', error.message);
      process.exit(1);
    }
  }

  async analyzeBundleSize() {
    console.log('📊 Bundle Size Analysis');
    console.log('=' * 40);

    try {
      const buildManifest = JSON.parse(
        fs.readFileSync(path.join(this.buildDir, 'build-manifest.json'), 'utf8')
      );

      let totalSize = 0;
      const sizeMap = new Map();

      // Analyze static chunks
      const staticDir = path.join(this.buildDir, 'static');
      if (fs.existsSync(staticDir)) {
        this.walkDirectory(staticDir, (filePath, stats) => {
          if (path.extname(filePath) === '.js') {
            const relativePath = path.relative(this.buildDir, filePath);
            sizeMap.set(relativePath, stats.size);
            totalSize += stats.size;
          }
        });
      }

      // Display results
      console.log(`Total Bundle Size: ${this.formatBytes(totalSize)}`);
      console.log(`Target Size: ${this.formatBytes(this.thresholds.totalSize)}`);
      console.log(`Status: ${totalSize <= this.thresholds.totalSize ? '✅ GOOD' : '⚠️ NEEDS OPTIMIZATION'}\n`);

      // Show largest files
      const sortedFiles = Array.from(sizeMap.entries())
        .sort((a, b) => b[1] - a[1])
        .slice(0, 5);

      console.log('🔍 Largest Files:');
      sortedFiles.forEach(([file, size]) => {
        console.log(`  ${file}: ${this.formatBytes(size)}`);
      });
      console.log();

    } catch (error) {
      console.log('⚠️ Could not analyze bundle size:', error.message);
    }
  }

  async analyzePages() {
    console.log('📄 Page Analysis');
    console.log('=' * 40);

    try {
      const pagesManifest = JSON.parse(
        fs.readFileSync(path.join(this.buildDir, 'server/pages-manifest.json'), 'utf8')
      );

      Object.entries(pagesManifest).forEach(([route, file]) => {
        const filePath = path.join(this.buildDir, 'server', file);
        if (fs.existsSync(filePath)) {
          const stats = fs.statSync(filePath);
          const status = stats.size <= this.thresholds.pageSize ? '✅' : '⚠️';
          console.log(`${status} ${route}: ${this.formatBytes(stats.size)}`);
        }
      });
      console.log();

    } catch (error) {
      console.log('⚠️ Could not analyze pages:', error.message);
    }
  }

  async analyzeChunks() {
    console.log('🧩 Chunk Analysis');
    console.log('=' * 40);

    try {
      const chunksDir = path.join(this.buildDir, 'static/chunks');
      if (!fs.existsSync(chunksDir)) {
        console.log('No chunks directory found\n');
        return;
      }

      const chunks = [];
      this.walkDirectory(chunksDir, (filePath, stats) => {
        if (path.extname(filePath) === '.js') {
          chunks.push({
            name: path.basename(filePath),
            size: stats.size,
            path: filePath
          });
        }
      });

      chunks
        .sort((a, b) => b.size - a.size)
        .slice(0, 10)
        .forEach(chunk => {
          const status = chunk.size <= this.thresholds.chunkSize ? '✅' : '⚠️';
          console.log(`${status} ${chunk.name}: ${this.formatBytes(chunk.size)}`);
        });
      console.log();

    } catch (error) {
      console.log('⚠️ Could not analyze chunks:', error.message);
    }
  }

  async generateRecommendations() {
    console.log('💡 Optimization Recommendations');
    console.log('=' * 40);

    const recommendations = [
      '• Enable gzip/brotli compression on your server',
      '• Use dynamic imports for large components',
      '• Optimize images with next/image component',
      '• Remove unused dependencies from package.json',
      '• Enable tree shaking for third-party libraries',
      '• Use React.lazy() for code splitting',
      '• Minimize console.log statements in production',
      '• Consider using a CDN for static assets'
    ];

    recommendations.forEach(rec => console.log(rec));
    console.log();
  }

  walkDirectory(dir, callback) {
    if (!fs.existsSync(dir)) return;

    fs.readdirSync(dir).forEach(file => {
      const filePath = path.join(dir, file);
      const stats = fs.statSync(filePath);

      if (stats.isDirectory()) {
        this.walkDirectory(filePath, callback);
      } else {
        callback(filePath, stats);
      }
    });
  }

  formatBytes(bytes) {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  }
}

// Run if called directly
if (require.main === module) {
  const analyzer = new BundleAnalyzer();
  analyzer.analyze().catch(console.error);
}

module.exports = BundleAnalyzer;