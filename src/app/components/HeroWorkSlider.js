
"use client";

import { useEffect, useState } from "react";

const slides = [
  {
    title: "Spreadsheet Data Organisation",
    category: "Data & Reporting",
    image: "/sampleImage1.jpg",
  },
  {
    title: "Order Tracking Spreadsheet",
    category: "Excel & Google Sheets",
    image: "/Data2.png",
  },
  {
    title: "Business Lead Research",
    category: "Research & Lead Generation",
    image: "/sampleImage2.jpg",
  },
  {
    title: "Weekly Payroll Spreadsheet",
    category: "Data & Reporting",
    image: "/Data4.png",
  },
  {
    title: "Muslim Group of Schools",
    category: "Website Development",
    image: "/sample6.png",
  },
  {
    title: "Ife Journal of Politics",
    category: "Website Development",
    image: "/websample1.png",
  },
  {
    title: "Employee Test Results Tracker",
    category: "Excel & Google Sheets",
    image: "/Data5.png",
  },
  {
    title: "Oyekan Foundation",
    category: "Website Development",
    image: "/websample.png",
  },
];

// Duplicate the first slide for a seamless loop.
const displaySlides = [...slides, slides[0]];

export default function HeroWorkSlider() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [transitionEnabled, setTransitionEnabled] = useState(true);

  // Automatically move to the next project.
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((current) => current + 1);
    }, 4500);

    return () => clearInterval(interval);
  }, []);

  // Reset to the first slide after reaching the duplicated slide.
  useEffect(() => {
    if (activeIndex !== slides.length) return;

    const timeout = setTimeout(() => {
      setTransitionEnabled(false);
      setActiveIndex(0);
    }, 850);

    return () => clearTimeout(timeout);
  }, [activeIndex]);

  // Restore animation after the reset.
  useEffect(() => {
    if (transitionEnabled) return;

    const timeout = setTimeout(() => {
      setTransitionEnabled(true);
    }, 60);

    return () => clearTimeout(timeout);
  }, [transitionEnabled]);

  const current = slides[activeIndex % slides.length];

  return (
    <div className="mx-auto w-full max-w-[530px]">

      {/* TELEVISION FRAME */}
      <div className="rounded-[20px] border-[8px] border-[#292321] bg-[#292321] p-1 shadow-[0_25px_60px_rgba(48,35,31,0.20)] sm:rounded-[24px] sm:border-[10px] sm:p-1.5">

        {/* TV SCREEN */}
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#E9E7E1]">

          {/* SLIDING TRACK */}
          <div
            className="flex h-full w-full"
            style={{
              transform: `translate3d(-${activeIndex * 100}%, 0, 0)`,
              transition: transitionEnabled
                ? "transform 800ms cubic-bezier(0.22, 1, 0.36, 1)"
                : "none",
              willChange: "transform",
            }}
          >
            {displaySlides.map((slide, index) => (
              <div
                key={`${slide.image}-${index}`}
                className="relative box-border flex h-full min-w-0 shrink-0 grow-0 basis-full items-center justify-center overflow-hidden bg-[#E9E7E1] p-3 sm:p-5"
                style={{
                  flex: "0 0 100%",
                  width: "100%",
                  minWidth: "100%",
                }}
              >
                <img
                  src={slide.image}
                  alt={slide.title}
                  draggable="false"
                  className="block h-full w-full object-contain"
                  loading={index === 0 ? "eager" : "lazy"}
                />
              </div>
            ))}
          </div>

          {/* SCREEN STATUS */}
          <div className="absolute left-3 top-3 z-10 flex items-center gap-2 bg-[#292321]/80 px-3 py-1.5 text-[9px] uppercase tracking-widest text-white backdrop-blur-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-[#A7C18A]" />
            {/* Now showing */}
          </div>
        </div>

        {/* TV BOTTOM BEZEL */}
        <div className="flex h-11 items-center justify-between px-3 sm:px-5">
          <div className="flex min-w-0 items-center gap-2">
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#A7C18A]" />

            <span className="truncate text-[10px] font-medium text-white/80">
              {current.title}
            </span>
          </div>

          <span className="ml-3 shrink-0 font-serif text-sm font-bold tracking-wider text-white/70">
            SR.
          </span>
        </div>
      </div>

      {/* TELEVISION STAND */}
      <div className="mx-auto h-8 w-16 bg-gradient-to-b from-[#39302B] to-[#292321]" />
      <div className="mx-auto h-2.5 w-36 rounded-full bg-[#292321] shadow-sm" />

    </div>
  );
}
