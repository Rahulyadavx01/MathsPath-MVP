import type { ReactNode } from 'react';

interface SectionCardProps {
  pill?: string;
  title?: string;
  children: ReactNode;
  soft?: boolean;
}

/**
 * Reusable grayscale content card matching the low-fidelity MathsPath wireframe.
 */
export function SectionCard({ pill, title, children, soft = false }: SectionCardProps) {
  return (
    <section className={soft ? 'card soft' : 'card'}>
      {pill && <span className="pill">{pill}</span>}
      {title && <h3 className="card-title">{title}</h3>}
      {children}
    </section>
  );
}
