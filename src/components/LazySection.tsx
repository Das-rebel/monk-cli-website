/**
 * LazySection Component
 * TreeQuest Content Track - Progressive section loading with intersection observer
 */

"use client";

import { useState, useRef, useCallback } from 'react';
import { useIntersectionObserver } from '@/hooks/useIntersectionObserver';
import { LoadingSpinner, SkeletonLoader } from './LoadingSpinner';
import { SectionErrorBoundary } from './ErrorBoundary';

interface LazySectionProps {
  children: React.ReactNode;
  fallback?: React.ReactNode;
  rootMargin?: string;
  threshold?: number;
  className?: string;
  minHeight?: string;
  once?: boolean;
  skeleton?: boolean;
}

export const LazySection: React.FC<LazySectionProps> = ({
  children,
  fallback,
  rootMargin = '50px',
  threshold = 0.1,
  className = '',
  minHeight = '200px',
  once = true,
  skeleton = false
}) => {
  const [hasLoaded, setHasLoaded] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const { isIntersecting } = useIntersectionObserver(ref, {
    rootMargin,
    threshold,
    freezeOnceVisible: once,
  });

  const handleLoad = useCallback(() => {
    if (isIntersecting && !hasLoaded) {
      setHasLoaded(true);
    }
  }, [isIntersecting, hasLoaded]);

  // Trigger load when intersecting
  if (isIntersecting && !hasLoaded) {
    handleLoad();
  }

  const defaultFallback = skeleton ? (
    <div className={`flex flex-col space-y-4 p-6 ${className}`} style={{ minHeight }}>
      <SkeletonLoader className="h-8 w-3/4" />
      <SkeletonLoader className="h-4 w-full" />
      <SkeletonLoader className="h-4 w-5/6" />
      <SkeletonLoader className="h-4 w-4/5" />
    </div>
  ) : (
    <div className={`flex items-center justify-center ${className}`} style={{ minHeight }}>
      <LoadingSpinner size="lg" label="Loading section..." />
    </div>
  );

  return (
    <div ref={ref} className={className} style={{ minHeight }}>
      <SectionErrorBoundary>
        {hasLoaded ? children : (fallback || defaultFallback)}
      </SectionErrorBoundary>
    </div>
  );
};

// Hook for intersection observer
export const useIntersectionObserver = (
  elementRef: React.RefObject<Element>,
  options: {
    threshold?: number | number[];
    root?: Element | null;
    rootMargin?: string;
    freezeOnceVisible?: boolean;
  } = {}
) => {
  const [isIntersecting, setIsIntersecting] = useState(false);
  const [hasBeenVisible, setHasBeenVisible] = useState(false);

  const { threshold = 0, root = null, rootMargin = '0%', freezeOnceVisible = false } = options;

  const checkIntersection = useCallback(
    ([entry]: IntersectionObserverEntry[]) => {
      const isElementIntersecting = entry.isIntersecting;
      
      if (isElementIntersecting && !hasBeenVisible) {
        setHasBeenVisible(true);
      }

      if (!freezeOnceVisible || !hasBeenVisible) {
        setIsIntersecting(isElementIntersecting);
      }
    },
    [freezeOnceVisible, hasBeenVisible]
  );

  const observer = useRef<IntersectionObserver | null>(null);

  const observeElement = useCallback(
    (element: Element) => {
      if (observer.current) observer.current.disconnect();
      
      observer.current = new IntersectionObserver(checkIntersection, {
        threshold,
        root,
        rootMargin,
      });
      
      observer.current.observe(element);
    },
    [checkIntersection, threshold, root, rootMargin]
  );

  // Set up observer when element is available
  React.useEffect(() => {
    const element = elementRef.current;
    if (element && window.IntersectionObserver) {
      observeElement(element);
    }

    return () => {
      if (observer.current) {
        observer.current.disconnect();
      }
    };
  }, [elementRef, observeElement]);

  return { isIntersecting, hasBeenVisible };
};

export default LazySection;