import type { ReactNode } from "react";
import { useInView } from "../hooks/useInView";

export const Reveal = ({ children, delay = 0 }: { children: ReactNode; delay?: number }) => {
  const { ref, isInView } = useInView<HTMLDivElement>()

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-out ${
        isInView ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
      }`}
    >
      {children}
    </div>
  )
}