export default function SectionLabel({ number, label, className = "" }) {
  return (
    <div className={`flex items-center gap-4 ${className}`}>
      <span className="font-mono text-[0.7rem] tracking-[0.32em] text-gold-400/80 uppercase">{number}</span>
      <span className="h-px w-12 bg-gold-400/40" />
      <span className="font-mono text-[0.7rem] tracking-[0.32em] text-bone-100/70 uppercase">{label}</span>
    </div>
  );
}
