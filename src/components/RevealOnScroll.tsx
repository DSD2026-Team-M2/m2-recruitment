import { createElement, type ReactNode, useEffect, useRef, useState } from "react";

type RevealOnScrollProps = {
  as?: "div" | "section" | "article";
  children: ReactNode;
  className?: string;
  id?: string;
  once?: boolean;
};

/**
 * 用一个简单的 IntersectionObserver 实现 section 淡入。
 * reduced motion 场景下直接显示，避免强制动画。
 */
export function RevealOnScroll({
  as,
  children,
  className = "",
  id,
  once = true,
}: RevealOnScrollProps) {
  const Component = as ?? "div";
  const ref = useRef<HTMLElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) {
      setIsVisible(true);
      return;
    }

    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);

          if (once) {
            observer.unobserve(entry.target);
          }
        } else if (!once) {
          setIsVisible(false);
        }
      },
      {
        threshold: 0.16,
        rootMargin: "0px 0px -40px 0px",
      },
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, [once]);

  return createElement(
    Component,
    {
      id,
      ref,
      className: `${className} transition duration-700 motion-reduce:transition-none ${
        isVisible ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"
      }`,
    },
    children,
  );
}
