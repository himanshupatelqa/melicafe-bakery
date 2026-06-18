import React, { useEffect, useRef } from "react";

interface Scroll3DProps {
  children: React.ReactNode;
  className?: string;
  maxRotation?: number; // max X rotation in degrees
  maxDepth?: number;    // max Z translation in px (depth)
  maxTranslate?: number; // max Y translation in px
}

export function Scroll3D({
  children,
  className = "",
  maxRotation = 6,
  maxDepth = 40,
  maxTranslate = 15,
}: Scroll3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    let isVisible = false;
    let ticking = false;

    // Use Intersection Observer so scroll calculations only run when the section is visible
    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible) {
          requestTick();
        }
      },
      { threshold: 0 }
    );
    observer.observe(el);

    const update3DTransforms = () => {
      if (!isVisible || !containerRef.current) {
        ticking = false;
        return;
      }

      const rect = el.getBoundingClientRect();
      const viewportHeight = window.innerHeight;
      const elementCenter = rect.top + rect.height / 2;
      const viewportCenter = viewportHeight / 2;
      
      // Calculate normalized offset from center of viewport (-1 to 1)
      const offset = (elementCenter - viewportCenter) / (viewportHeight / 2);
      
      // Clamp between -1.5 and 1.5
      const clampedOffset = Math.max(-1.5, Math.min(1.5, offset));

      // Scale down 3D effects on small mobile viewports for smooth scrolling performance
      const isMobile = window.innerWidth < 768;
      const scaleFactor = isMobile ? 0.35 : 1.0;

      const rotX = clampedOffset * maxRotation * scaleFactor;
      const transY = clampedOffset * maxTranslate * scaleFactor;
      const transZ = -Math.abs(clampedOffset) * maxDepth * scaleFactor;
      
      // Gentle fade out at the very edges of the screen
      const opacity = 1 - Math.min(Math.abs(clampedOffset) * 0.2, 0.3);

      el.style.transform = `perspective(1000px) rotateX(${rotX}deg) translateY(${transY}px) translateZ(${transZ}px)`;
      el.style.opacity = opacity.toString();
      
      ticking = false;
    };

    const requestTick = () => {
      if (!ticking) {
        requestAnimationFrame(update3DTransforms);
        ticking = true;
      }
    };

    const handleScroll = () => {
      requestTick();
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });
    
    // Initial paint
    requestTick();

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, [maxRotation, maxDepth, maxTranslate]);

  return (
    <div
      ref={containerRef}
      className={`will-change-transform ${className}`}
      style={{
        transformStyle: "preserve-3d",
        transition: "transform 0.15s cubic-bezier(0.25, 0.8, 0.25, 1), opacity 0.15s ease-out",
      }}
    >
      {children}
    </div>
  );
}
export default Scroll3D;
