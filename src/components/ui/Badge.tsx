type Props = { label: string; value: number; muted?: boolean };

export default function Badge({ label, value, muted = false }: Props) {
  return (
    <div
      className={[
        'inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-sm font-medium shadow-sm',
        muted
          ? 'border-slate-200 bg-white/70 text-slate-700'
          : 'border-slate-200 bg-white/80 text-slate-800',
      ].join(' ')}
      aria-label={`${label} ${value}명`}
      title={`${label} ${value}명`}
    >
      <span
        className={[
          'inline-block h-2 w-2 rounded-full',
          muted ? 'bg-slate-400' : 'bg-emerald-500',
        ].join(' ')}
      />
      <span className="text-slate-600">{label}</span>
      <span className="tabular-nums text-slate-900">{value}</span>
      <span className="text-slate-600">명</span>
    </div>
  );
}
