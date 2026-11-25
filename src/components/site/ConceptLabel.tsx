export function ConceptLabel({ children = "Concept preview · Provisional" }: { children?: string }) {
  return (
    <span className="eyebrow inline-flex items-center gap-2 border border-current px-2.5 py-1 opacity-80">
      <span aria-hidden className="h-1 w-1 rounded-full bg-current" />
      {children}
    </span>
  );
}
