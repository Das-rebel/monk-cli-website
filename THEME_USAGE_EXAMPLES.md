# MONK CLI Theme System Usage Examples

## Lion/Brave Theme Implementation Complete ✅

The complete TailwindCSS design system with lion/brave theme is now operational.

## Available Theme Components

### 1. Color System
```tsx
// Tailwind classes
<div className="bg-primary-500 text-white">Primary Button</div>
<div className="bg-secondary-700 text-secondary-100">Dark Card</div>

// CSS classes
<button className="btn-primary">Action Button</button>
<button className="btn-secondary">Secondary Action</button>
```

### 2. Gradient System
```tsx
// Tailwind gradients
<div className="bg-gradient-primary">Hero Background</div>
<div className="bg-gradient-hero">Enhanced Hero</div>

// CSS utility classes
<div className="bg-brave">Brave Theme Background</div>
<h1 className="text-lion">Lion Theme Text</h1>
```

### 3. Typography & Fonts
```tsx
// Inter font (default)
<p className="font-sans">Professional text content</p>

// JetBrains Mono for code
<code className="font-mono">monk install package</code>
```

### 4. Animations
```tsx
// Tailwind animation classes
<div className="animate-fade-in">Fading in content</div>
<div className="animate-slide-up">Sliding up element</div>
<div className="animate-gradient-shift">Animated gradient</div>

// CSS animation classes
<div className="animate-fade-in-up">Combined fade and slide</div>
```

### 5. Developer-Specific Components
```tsx
// Terminal window styling
<div className="terminal-window">
  <div className="terminal-header">
    <span className="terminal-dot close"></span>
    <span className="terminal-dot minimize"></span>
    <span className="terminal-dot maximize"></span>
  </div>
  <pre><code>$ monk --version</code></pre>
</div>

// Status indicators
<div className="status-success">Build successful</div>
<div className="status-error">Error occurred</div>
<div className="status-warning">Warning message</div>
<div className="status-info">Information</div>
```

### 6. TypeScript Theme Integration
```tsx
import theme, { lionTheme, components, utils } from '@/styles/theme';

// Use theme values directly
const primaryColor = lionTheme.primary; // #FF6B35
const gradient = lionTheme.gradient; // linear-gradient(135deg, #FF6B35 0%, #F7931E 100%)

// Generate colors with opacity
const semiTransparent = utils.withOpacity('#FF6B35', 0.5);

// Component configurations
const buttonStyles = components.button.variants.primary;
```

### 7. Performance Classes
```tsx
// GPU acceleration for smooth animations
<div className="gpu-accelerate animate-slide-up">
  Smooth animated content
</div>

// CSS containment for performance
<div className="contain-layout">Layout contained element</div>
<div className="contain-paint">Paint contained element</div>
```

### 8. Developer Debug Utilities
```tsx
// Show grid overlay for debugging
<div className="debug-grid">Content with grid overlay</div>

// Outline all elements for debugging
<div className="debug-outline">
  <p>All child elements will be outlined</p>
</div>
```

## Configuration Files Updated

1. ✅ **tailwind.config.js**: Complete configuration with lion/brave theme
2. ✅ **src/app/globals.css**: Professional typography, animations, utilities
3. ✅ **src/styles/theme.ts**: TypeScript theme exports and utilities

## Key Features Implemented

- **Orange Gradient Palette** (#FF6B35 to #F7931E)
- **Inter + JetBrains Mono** font system
- **Performance-optimized** animations and transforms
- **Developer-focused** components (terminal, status indicators)
- **Dark mode support** with CSS variables
- **TypeScript integration** with theme utilities
- **Responsive design** helpers and breakpoints
- **Accessibility features** (focus states, proper contrast)

## Theme System Status: OPERATIONAL ✅

The complete TailwindCSS design system is ready for production use with the MONK CLI landing page.