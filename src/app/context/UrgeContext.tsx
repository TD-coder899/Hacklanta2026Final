import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export interface Urge {
  id: string;
  timestamp: string;
  intensity: number;
  trigger: string;
  location: string;
  emotions: string;
  thoughts: string;
  duration: string;
  notes: string;
}

interface UrgeContextType {
  urges: Urge[];
  addUrge: (urge: Omit<Urge, 'id' | 'timestamp'>) => void;
  deleteUrge: (id: string) => void;
  clearAllUrges: () => void;
}

const UrgeContext = createContext<UrgeContextType | undefined>(undefined);

export function UrgeProvider({ children }: { children: ReactNode }) {
  const [urges, setUrges] = useState<Urge[]>(() => {
    // Load from localStorage on initialization
    const stored = localStorage.getItem('urgetracker_urges');
    if (stored) {
      try {
        return JSON.parse(stored);
      } catch (e) {
        console.error('Failed to parse stored urges:', e);
        return [];
      }
    }
    return [];
  });

  // Save to localStorage whenever urges change
  useEffect(() => {
    localStorage.setItem('urgetracker_urges', JSON.stringify(urges));
  }, [urges]);

  const addUrge = (urgeData: Omit<Urge, 'id' | 'timestamp'>) => {
    const newUrge: Urge = {
      ...urgeData,
      id: `urge-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      timestamp: new Date().toISOString(),
    };
    setUrges((prev) => [newUrge, ...prev]);
  };

  const deleteUrge = (id: string) => {
    setUrges((prev) => prev.filter((urge) => urge.id !== id));
  };

  const clearAllUrges = () => {
    if (confirm('Are you sure you want to delete all logged urges? This cannot be undone.')) {
      setUrges([]);
    }
  };

  return (
    <UrgeContext.Provider value={{ urges, addUrge, deleteUrge, clearAllUrges }}>
      {children}
    </UrgeContext.Provider>
  );
}

export function useUrges() {
  const context = useContext(UrgeContext);
  if (context === undefined) {
    throw new Error('useUrges must be used within an UrgeProvider');
  }
  return context;
}
