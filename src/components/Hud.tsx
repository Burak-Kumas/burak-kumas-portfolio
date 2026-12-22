// Fütüristik arayüz parçaları: köşe çerçevesi ve numaralı etiket.
export function Corners({ className = "" }: { className?: string }) {
  const c = "absolute size-3 border-lime";
  return (
    <span aria-hidden className={`pointer-events-none absolute inset-0 ${className}`}>
      <span className={`${c} left-0 top-0 border-l border-t`} /><span className={`${c} right-0 top-0 border-r border-t`} />
      <span className={`${c} bottom-0 left-0 border-b border-l`} /><span className={`${c} bottom-0 right-0 border-b border-r`} />
    </span>
  );
}

export function Tag({ n, children, className = "" }: { n: string; children: React.ReactNode; className?: string }) {
  return (
    <p className={`font-mono text-[11px] uppercase tracking-[0.18em] text-mute ${className}`}>
      <span className="text-lime">[{n}]</span> {children}
    </p>
  );
}
