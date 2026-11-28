export function SlideProgress({ current, total }: { current: number; total: number }) {
  const percent = total > 1 ? (current / (total - 1)) * 100 : 100;
  return (
    <div
      className="h-[5px] w-full bg-line"
      role="progressbar"
      aria-label="Kemajuan presentasi"
      aria-valuemin={1}
      aria-valuemax={total}
      aria-valuenow={current + 1}
    >
      <div className="h-full bg-hmi transition-[width] duration-500 ease-out" style={{ width: `${percent}%` }} />
    </div>
  );
}
