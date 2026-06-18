import { useRef, useEffect } from "react";

export function use3DTilt(maxTilt = 8, scale = 1.02) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let frameId: number;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const xc = rect.width / 2;
      const yc = rect.height / 2;
      
      const rotateY = ((x - xc) / xc) * maxTilt;
      const rotateX = -((y - yc) / yc) * maxTilt;

      // Use requestAnimationFrame for smooth performance
      cancelAnimationFrame(frameId);
      frameId = requestAnimationFrame(() => {
        el.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(${scale}, ${scale}, ${scale})`;
      });
    };

    const handleMouseLeave = () => {
      cancelAnimationFrame(frameId);
      frameId = requestAnimationFrame(() => {
        el.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)";
      });
    };

    el.addEventListener("mousemove", handleMouseMove);
    el.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      cancelAnimationFrame(frameId);
      el.removeEventListener("mousemove", handleMouseMove);
      el.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [maxTilt, scale]);

  return ref;
}
