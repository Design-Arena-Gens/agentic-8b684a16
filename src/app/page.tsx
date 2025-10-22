"use client";

import { useEffect, useState } from "react";
import { onboardingSlides } from "@/data/onboardingSlides";
import { OnboardingSlide } from "@/components/OnboardingSlide";
import { SlideControls } from "@/components/SlideControls";
import { VideoBackground } from "@/components/VideoBackground";

export default function HomePage() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % onboardingSlides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <VideoBackground overlayClassName="from-black/90 via-deep-purple/80 to-black/85">
      <div className="flex flex-col items-center justify-center">
        {onboardingSlides.map((slide, idx) => (
          <OnboardingSlide
            key={slide.id}
            title={slide.title}
            description={slide.description}
            isActive={idx === index}
            index={idx}
            total={onboardingSlides.length}
          />
        ))}
        <SlideControls total={onboardingSlides.length} activeIndex={index} onChange={setIndex} />
      </div>
    </VideoBackground>
  );
}
