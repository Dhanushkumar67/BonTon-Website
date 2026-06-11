import { useEffect, useRef } from "react";
import type { ReactNode } from "react";

interface ScrollRevealProps {
  children: ReactNode;
}

const ScrollReveal = ({ children }: ScrollRevealProps) => {
  const sectionRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        const entry = entries[0];

        if (entry.isIntersecting) {
          entry.target.classList.add("section-show");
          entry.target.classList.remove("section-hidden");
          obs.unobserve(entry.target);
        }
      },
      { threshold: 0.15 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);

    return () => observer.disconnect();
  }, []);

  return (
    <div ref={sectionRef} className="section-hidden">
      {children}
    </div>
  );
};

export default ScrollReveal;
