import type { ReactNode } from 'react';

interface ClauseSectionProps {
  label?: string;
  children: ReactNode;
}

export function ClauseSection({ label, children }: ClauseSectionProps) {
  const isSubClause = label !== undefined && /^[a-z]$/.test(label);

  return (
    <section className={isSubClause ? 'ml-6 mt-2' : 'mt-6'}>
      <div className="flex gap-2">
        {label && (
          <span className="font-sans text-brand-green shrink-0">
            {isSubClause ? `(${label})` : `${label}.`}
          </span>
        )}
        <div className="flex-1 min-w-0">{children}</div>
      </div>
    </section>
  );
}
