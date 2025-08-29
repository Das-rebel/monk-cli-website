/**
 * ClientOnly Component
 * TreeQuest Animation Track - SSR-safe component wrapper
 * Prevents hydration mismatches for client-side only components
 */

"use client";

import { useEffect, useState } from 'react';

interface ClientOnlyProps {
  children: React.ReactNode;
  fallback?: React.ReactNode;
  className?: string;
}

export const ClientOnly: React.FC<ClientOnlyProps> = ({ 
  children, 
  fallback = null,
  className = '' 
}) => {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  if (!isClient) {
    return (
      <div className={className}>
        {fallback}
      </div>
    );
  }

  return <>{children}</>;
};

export default ClientOnly;