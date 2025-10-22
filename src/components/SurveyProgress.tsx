type SurveyProgressProps = {
  current: number;
  total: number;
};

export const SurveyProgress = ({ current, total }: SurveyProgressProps) => {
  return (
    <div className="mb-8 flex items-center gap-4">
      {Array.from({ length: total }).map((_, idx) => (
        <div key={idx} className="flex-1">
          <div
            className={`h-2 rounded-full transition-all ${
              idx <= current ? "bg-accent-orange" : "bg-white/10"
            }`}
          />
        </div>
      ))}
      <span className="text-sm text-white/50">
        {current + 1} / {total}
      </span>
    </div>
  );
};
