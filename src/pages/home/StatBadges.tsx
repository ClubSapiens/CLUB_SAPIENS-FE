import Badge from '../../components/ui/Badge';

type Props = { loading: boolean; total?: number };

export default function StatBadges({ loading, total = 0 }: Props) {
  return (
    <div className="fade-up fade-up-delay-4 mt-4 flex flex-wrap items-center justify-center gap-2">
      {loading ? (
        <div className="h-9 w-40 animate-pulse rounded-full bg-slate-200/80" />
      ) : (
        <Badge label="현재 등록" value={total} />
      )}
    </div>
  );
}
