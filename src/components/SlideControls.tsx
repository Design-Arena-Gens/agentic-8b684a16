"use client";

type SlideControlsProps = {
  total: number;
  activeIndex: number;
  onChange: (index: number) => void;
};

export const SlideControls = ({ total, activeIndex, onChange }: SlideControlsProps) => {
  return (
    <div className="mt-12 flex items-center justify-center space-x-4">
      {Array.from({ length: total }).map((_, idx) => (
        <button
          key={idx}
          onClick={() => onChange(idx)}
          className={`h-3 rounded-full transition-all ${
            idx === activeIndex ? "w-12 bg-accent-orange shadow-glow" : "w-6 bg-white/30"
          }`}
          aria-label={`Go to slide ${idx + 1}`}
        />
      ))}
    </div>
  );
};
