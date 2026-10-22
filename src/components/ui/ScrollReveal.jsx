"use client";

import { useEffect, useRef, useState } from "react";

// Singleton IntersectionObserver for maximum performance and zero duplicate observers
let sharedObserver = null;
const observerCallbacks = new Map();

function getSharedObserver() {
  if (typeof window === "undefined") return null;

  if (!sharedObserver && "IntersectionObserver" in window) {
    sharedObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const cb = observerCallbacks.get(entry.target);
            if (cb) {
              cb();
              observerCallbacks.delete(entry.target);
              sharedObserver.unobserve(entry.target);
            }
          }
        });
      },
      {
        root: null,
        rootMargin: "0px 0px 80px 0px", // triggers 80px before entering viewport for silky entrance
        threshold: 0.05,
      }
    );
  }

  return sharedObserver;
}

export function useScrollReveal(options = {}) {
  const { delay = 0 } = options;
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // When prefers-reduced-motion is active, reveal immediately without animation
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      const immediateTimer = setTimeout(() => setIsVisible(true), 0);
      return () => clearTimeout(immediateTimer);
    }

    const element = ref.current;
    if (!element) return;

    // Failsafe safety fallback: ensures content is NEVER permanently hidden
    // even if IntersectionObserver fails, layout stalls, or in headless/crawler environments
    const fallbackTimer = setTimeout(() => {
      setIsVisible(true);
    }, 2500);

    const observer = getSharedObserver();
    if (!observer) {
      const timer = setTimeout(() => setIsVisible(true), 10);
      return () => {
        clearTimeout(timer);
        clearTimeout(fallbackTimer);
      };
    }

    let delayTimer = null;
    const triggerReveal = () => {
      clearTimeout(fallbackTimer);
      if (delay > 0) {
        delayTimer = setTimeout(() => setIsVisible(true), delay);
      } else {
        setIsVisible(true);
      }
    };

    observerCallbacks.set(element, triggerReveal);
    observer.observe(element);

    return () => {
      clearTimeout(fallbackTimer);
      if (delayTimer) clearTimeout(delayTimer);
      observerCallbacks.delete(element);
      if (observer) {
        observer.unobserve(element);
      }
    };
  }, [delay]);

  return [ref, isVisible];
}

export default function ScrollReveal({
  children,
  animation = "fade-up",
  delay = 0,
  duration = 600,
  className = "",
  as: Component = "div",
  ...props
}) {
  const [ref, isVisible] = useScrollReveal({ delay });

  // Map animation type to CSS classes
  const getAnimationClasses = () => {
    const baseTransition =
      "transition-all ease-[cubic-bezier(0.16,1,0.3,1)] will-change-[opacity,transform]";

    switch (animation) {
      case "fade-up":
        return `${baseTransition} ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
        }`;
      case "fade-down":
        return `${baseTransition} ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-6"
        }`;
      case "fade-scale":
        return `${baseTransition} ${
          isVisible
            ? "opacity-100 scale-100 translate-y-0"
            : "opacity-0 scale-95 translate-y-4"
        }`;
      case "fade-in":
        return `transition-opacity ease-out will-change-[opacity] ${
          isVisible ? "opacity-100" : "opacity-0"
        }`;
      default:
        return `${baseTransition} ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
        }`;
    }
  };

  return (
    <Component
      ref={ref}
      style={{
        transitionDuration: `${duration}ms`,
      }}
      className={`scroll-reveal-item ${getAnimationClasses()} ${className}`}
      {...props}
    >
      {children}
    </Component>
  );
}
