"use client";

import React, { createContext, useContext, useState, useEffect, useCallback, useRef } from "react";
import { usePathname } from "next/navigation";

interface LoaderContextType {
  loading: boolean;
  isLoaderComplete: boolean;
  completeLoader: () => void;
  startLoader: () => void;
}

const LoaderContext = createContext<LoaderContextType>({
  loading: true,
  isLoaderComplete: false,
  completeLoader: () => {},
  startLoader: () => {},
});

export function LoaderProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [loading, setLoading] = useState(true);
  const [isLoaderComplete, setIsLoaderComplete] = useState(false);
  const prevPathRef = useRef<string | null>(null);

  // Trigger loader on route change or initial mount
  useEffect(() => {
    // Only reset if pathname changed or initial mount
    setLoading(true);
    setIsLoaderComplete(false);
    prevPathRef.current = pathname;

    // Loader display duration before initiating exit animation
    const timer = setTimeout(() => {
      setLoading(false);
      setIsLoaderComplete(true);
    }, 600);

    return () => {
      clearTimeout(timer);
    };
  }, [pathname]);

  const completeLoader = useCallback(() => {
    setIsLoaderComplete(true);
  }, []);

  const startLoader = useCallback(() => {
    setLoading(true);
    setIsLoaderComplete(false);
  }, []);

  return (
    <LoaderContext.Provider
      value={{
        loading,
        isLoaderComplete,
        completeLoader,
        startLoader,
      }}
    >
      {children}
    </LoaderContext.Provider>
  );
}

export function useLoader() {
  const context = useContext(LoaderContext);
  if (!context) {
    return {
      loading: false,
      isLoaderComplete: true,
      completeLoader: () => {},
      startLoader: () => {},
    };
  }
  return context;
}
