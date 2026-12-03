'use client';

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { flushSync } from 'react-dom';

export type Theme = 'light' | 'dark';

export interface ThemeOrigin {
  x: number;
  y: number;
}

interface ThemeContextType {
  theme: Theme;
  toggleTheme: (origin?: ThemeOrigin) => void;
  setTheme: (t: Theme, origin?: ThemeOrigin) => void;
}

const ThemeContext = createContext<ThemeContextType>({
  theme: 'light',
  toggleTheme: () => {},
  setTheme: () => {},
});

interface ViewTransitionLike {
  ready?: Promise<void>;
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<Theme>('light');

  useEffect(() => {
    const id = requestAnimationFrame(() => {
      const saved = (localStorage.getItem('sajalm-theme') || localStorage.getItem('sajdex-theme')) as Theme | null;
      if (saved === 'dark') {
        setThemeState('dark');
        document.documentElement.classList.add('dark');
      } else {
        setThemeState('light');
        document.documentElement.classList.remove('dark');
      }
    });
    return () => cancelAnimationFrame(id);
  }, []);

  const applyThemeClasses = useCallback((newTheme: Theme) => {
    if (newTheme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, []);

  const setTheme = useCallback(
    (newTheme: Theme, origin?: ThemeOrigin) => {
      localStorage.setItem('sajalm-theme', newTheme);

      const prefersReducedMotion =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      const docWithTransition =
        typeof document !== 'undefined'
          ? (document as Document & {
              startViewTransition?: (cb: () => void) => ViewTransitionLike;
            })
          : null;

      if (!docWithTransition?.startViewTransition || prefersReducedMotion) {
        setThemeState(newTheme);
        applyThemeClasses(newTheme);
        return;
      }

      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const x = origin?.x ?? vw / 2;
      const y = origin?.y ?? vh / 2;
      const maxRadius = Math.hypot(Math.max(x, vw - x), Math.max(y, vh - y));

      const transition = docWithTransition.startViewTransition(() => {
        flushSync(() => {
          setThemeState(newTheme);
          applyThemeClasses(newTheme);
        });
      });

      transition.ready
        ?.then(() => {
          document.documentElement.animate(
            {
              clipPath: [
                `circle(0px at ${x}px ${y}px)`,
                `circle(${maxRadius}px at ${x}px ${y}px)`,
              ],
            },
            {
              duration: 420,
              easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
              fill: 'forwards',
              pseudoElement: '::view-transition-new(root)',
            }
          );
        })
        .catch(() => {});
    },
    [applyThemeClasses]
  );

  const toggleTheme = useCallback(
    (origin?: ThemeOrigin) => {
      const next = theme === 'light' ? 'dark' : 'light';
      setTheme(next, origin);
    },
    [theme, setTheme]
  );

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
