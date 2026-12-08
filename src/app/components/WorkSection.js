
"use client";

import { useEffect, useState } from "react";

const categories = [
  {
    title: "Data & Spreadsheet Work",
    description: "Excel, Google Sheets, data cleaning and reporting.",
    cover: "/sampleImage1.jpg",
    projects: [
      {
        title: "Spreadsheet Data Cleaning & Organisation",
        description: "Organising data and preparing spreadsheets for reporting.",
        image: "/sampleImage1.jpg",
      },
      {
        title: "Order Tracking Spreadsheet",
        description: "Order records, status dropdowns and automatic calculations.",
        image: "/Data2.png",
      },
      {
        title: "Weekly Payroll Spreadsheet",
        description: "Employee hours, overtime and payroll calculations.",
        image: "/Data4.png",
      },
      {
        title: "Employee Test Results Tracker",
        description: "Assessment records, percentages and performance indicators.",
        image: "/Data5.png",
      },
    ],
  },
  {
    title: "Research & Lead Generation",
    description: "Online research, prospecting and organised lead lists.",
    cover: "/sampleImage2.jpg",
    projects: [
      {
        title: "Business Lead Research",
        description: "Business research and organised prospect information.",
        image: "/sampleImage2.jpg",
      },
    ],
  },
  {
    title: "Website Development",
    description: "Responsive websites and web applications I've built.",
    cover: "/sample6.png",
    projects: [
      {
        title: "Muslim Group of Schools",
        description: "A responsive school website.",
        image: "/sample6.png",
      },
      {
        title: "Ife Journal of Politics",
        description: "An academic journal website with article publishing features.",
        image: "/websample1.png",
        link: "https://ifejournalofpolitics.com",
      },
      {
        title: "Oyekan Foundation",
        description: "A website developed to present the foundation and its work.",
        image: "/websample.png",
      },
    ],
  },
];

export default function WorkSection() {
  const [activeCategory, setActiveCategory] = useState(null);
  const [activeImage, setActiveImage] = useState(null);

  const selectedCategory =
    activeCategory !== null ? categories[activeCategory] : null;

  const selectedImage =
    activeImage !== null
      ? categories[activeImage.categoryIndex].projects[
          activeImage.projectIndex
        ]
      : null;

  // Stop the page behind either modal from scrolling.
  useEffect(() => {
    if (activeCategory === null && activeImage === null) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [activeCategory, activeImage]);

  // Keyboard controls.
  useEffect(() => {
    if (activeCategory === null && activeImage === null) return;

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        if (activeImage !== null) {
          setActiveImage(null);
        } else {
          setActiveCategory(null);
        }
      }

      if (activeImage !== null) {
        const images =
          categories[activeImage.categoryIndex].projects;

        if (images.length > 1 && event.key === "ArrowLeft") {
          event.preventDefault();

          setActiveImage((current) => ({
            ...current,
            projectIndex:
              current.projectIndex === 0
                ? images.length - 1
                : current.projectIndex - 1,
          }));
        }

        if (images.length > 1 && event.key === "ArrowRight") {
          event.preventDefault();

          setActiveImage((current) => ({
            ...current,
            projectIndex:
              current.projectIndex === images.length - 1
                ? 0
                : current.projectIndex + 1,
          }));
        }
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeCategory, activeImage]);

  function openCategory(index) {
    setActiveImage(null);
    setActiveCategory(index);
  }

  function openImage(categoryIndex, projectIndex) {
    setActiveImage({ categoryIndex, projectIndex });
  }

  function closeImage() {
    setActiveImage(null);
  }

  function closeCategory() {
    setActiveImage(null);
    setActiveCategory(null);
  }

  function showPrevious() {
    const images = categories[activeImage.categoryIndex].projects;

    setActiveImage((current) => ({
      ...current,
      projectIndex:
        current.projectIndex === 0
          ? images.length - 1
          : current.projectIndex - 1,
    }));
  }

  function showNext() {
    const images = categories[activeImage.categoryIndex].projects;

    setActiveImage((current) => ({
      ...current,
      projectIndex:
        current.projectIndex === images.length - 1
          ? 0
          : current.projectIndex + 1,
    }));
  }

  return (
    <>
      {/* MAIN WORK SECTION */}
      <section
        id="work"
        className="scroll-mt-20 border-y border-[#E7E1D9] bg-[#EFECE6]"
      >
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">

          <div className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#804650]">
              Portfolio
            </p>

            <h2 className="mt-3 font-serif text-3xl sm:text-4xl">
              Selected work
            </h2>

            <p className="mt-3 text-sm leading-6 text-[#756B63]">
              A look at my work across data, research and website development.
            </p>
          </div>

          {/* THREE CATEGORY CARDS */}
          <div className="mt-9 grid gap-6 md:grid-cols-3">
            {categories.map((category, index) => (
              <article
                key={category.title}
                className="group overflow-hidden border border-[#E0D9D0] bg-[#F9F7F3]"
              >
                {/* Clicking the image opens it directly in full view */}
                <button
                  type="button"
                  onClick={() => openImage(index, 0)}
                  aria-label={`View ${category.title} cover image`}
                  className="block aspect-[4/3] w-full cursor-zoom-in overflow-hidden bg-[#E6E1D9]"
                >
                  <img
                    src={category.cover}
                    alt={category.title}
                    loading="lazy"
                    className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-[1.04]"
                  />
                </button>

                <div className="p-5 sm:p-6">
                  <h3 className="font-serif text-xl font-medium">
                    {category.title}
                  </h3>

                  <p className="mt-3 text-sm leading-6 text-[#756B63]">
                    {category.description}
                  </p>

                  {/* Clicking View more opens all projects in this category */}
                  <button
                    type="button"
                    onClick={() => openCategory(index)}
                    className="mt-6 inline-flex items-center gap-2 border-b border-[#804650] pb-1 text-sm font-semibold text-[#804650] transition hover:gap-3"
                  >
                    View more <span aria-hidden="true">↗</span>
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CATEGORY GALLERY */}
      {selectedCategory && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 p-3 backdrop-blur-sm sm:p-6"
          onClick={(event) => {
            if (event.target === event.currentTarget) closeCategory();
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="category-title"
            className="flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden border border-[#E7E1D9] bg-[#F7F5F0] shadow-2xl"
          >
            {/* GALLERY HEADER */}
            <div className="flex shrink-0 items-center justify-between gap-4 border-b border-[#E7E1D9] px-5 py-5 sm:px-7">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#804650]">
                  Portfolio
                </p>

                <h3
                  id="category-title"
                  className="mt-2 font-serif text-xl sm:text-2xl"
                >
                  {selectedCategory.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={closeCategory}
                aria-label="Close project gallery"
                className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#DDD6CD] text-2xl transition hover:bg-[#302A27] hover:text-white"
              >
                ×
              </button>
            </div>

            {/* ALL PROJECTS IN THE SELECTED CATEGORY */}
            <div className="min-h-0 flex-1 overflow-y-auto p-5 sm:p-7">
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {selectedCategory.projects.map((project, index) => (
                  <article key={project.title}>
                    <button
                      type="button"
                      onClick={() =>
                        openImage(activeCategory, index)
                      }
                      aria-label={`View ${project.title} full image`}
                      className="group relative block aspect-[4/3] w-full cursor-zoom-in overflow-hidden border border-[#DDD6CD] bg-[#E7E3DC]"
                    >
                      <img
                        src={project.image}
                        alt={project.title}
                        loading="lazy"
                        className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-[1.04]"
                      />

                      <span className="absolute inset-0 flex items-end justify-end bg-black/0 p-3 transition group-hover:bg-black/20">
                        <span className="bg-white px-3 py-2 text-xs font-medium text-[#302A27] opacity-0 transition group-hover:opacity-100">
                          View image ↗
                        </span>
                      </span>
                    </button>

                    <h4 className="mt-3 text-sm font-semibold">
                      {project.title}
                    </h4>

                    <p className="mt-1 text-xs leading-5 text-[#756B63]">
                      {project.description}
                    </p>

                    {project.link && (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noreferrer"
                        className="mt-3 inline-block text-xs font-semibold text-[#804650] underline underline-offset-4 hover:text-[#302A27]"
                      >
                        Visit live website ↗
                      </a>
                    )}
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* FULL IMAGE VIEWER */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-[110] flex items-center justify-center bg-black/95 p-3 backdrop-blur-sm sm:p-6"
          onClick={(event) => {
            if (event.target === event.currentTarget) closeImage();
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`Full image: ${selectedImage.title}`}
            className="flex max-h-[95vh] w-full max-w-6xl flex-col overflow-hidden border border-white/15 bg-[#242220] shadow-2xl"
          >
            {/* IMAGE HEADER */}
            <div className="flex shrink-0 items-center justify-between gap-4 border-b border-white/10 px-4 py-4 sm:px-6">
              <div className="min-w-0">
                <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#D29A87]">
                  {categories[activeImage.categoryIndex].title}
                </p>

                <h3 className="mt-1 truncate text-sm font-medium text-white sm:text-base">
                  {selectedImage.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={closeImage}
                aria-label="Close full image"
                className="flex h-10 w-10 shrink-0 items-center justify-center border border-white/20 text-2xl text-white transition hover:bg-white hover:text-[#302A27]"
              >
                ×
              </button>
            </div>

            {/* FULL IMAGE - NO CROPPING */}
            <div className="relative flex min-h-[40vh] flex-1 items-center justify-center overflow-hidden bg-[#111] p-3 sm:min-h-[55vh] sm:p-6">

              {categories[activeImage.categoryIndex].projects.length > 1 && (
                <button
                  type="button"
                  onClick={showPrevious}
                  aria-label="Previous image"
                  className="absolute left-2 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center border border-white/25 bg-black/60 text-2xl text-white transition hover:bg-white hover:text-black sm:left-4"
                >
                  ‹
                </button>
              )}

              <img
                key={selectedImage.image}
                src={selectedImage.image}
                alt={selectedImage.title}
                className="max-h-[72vh] max-w-full object-contain"
              />

              {categories[activeImage.categoryIndex].projects.length > 1 && (
                <button
                  type="button"
                  onClick={showNext}
                  aria-label="Next image"
                  className="absolute right-2 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center border border-white/25 bg-black/60 text-2xl text-white transition hover:bg-white hover:text-black sm:right-4"
                >
                  ›
                </button>
              )}
            </div>

            {/* IMAGE FOOTER */}
            <div className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-t border-white/10 px-4 py-4 sm:px-6">
              <p className="text-xs leading-5 text-white/65">
                {selectedImage.description}
              </p>

              <span className="shrink-0 text-xs text-white/50">
                {activeImage.projectIndex + 1} /{" "}
                {categories[activeImage.categoryIndex].projects.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
