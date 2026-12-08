
"use client";

import { useState } from "react";
import Image from "next/image";
import WorkSection from "./components/WorkSection";

const supportAreas = [
  {
    number: "01",
    title: "Virtual Assistance",
    description:
      "Administrative support, task coordination, document organisation and everyday tasks that keep work running smoothly.",
    tags: ["Administrative Tasks", "Organisation", "Online Support"],
  },
  {
    number: "02",
    title: "Research & Lead Generation",
    description:
      "Finding useful information, researching prospects and building accurate, organised contact lists.",
    tags: ["Web Research", "Lead Research", "Prospecting"],
  },
  {
    number: "03",
    title: "Data Management",
    description:
      "Accurate data entry, spreadsheet updates, data cleaning and keeping information organised and easy to use.",
    tags: ["Excel", "Google Sheets", "Data Cleaning"],
  },
];

export default function Home() {
  const [selectedSetup, setSelectedSetup] = useState(null);

  return (
    <main
      id="top"
      className="min-h-screen overflow-hidden bg-[#F8F1EC] text-[#392D29]"
    >
      {/* Header */}
      <header className="border-b border-[#E9DCD3]">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-10">
          <a
            href="#top"
            className="text-2xl font-bold tracking-tight text-[#795449]"
          >
            SR.
          </a>

          <nav className="hidden items-center gap-9 text-sm font-medium text-[#78675F] md:flex">
            <a href="#support" className="transition hover:text-[#795449]">
              What I Do
            </a>
            <a href="#work" className="transition hover:text-[#795449]">
              My Work
            </a>
            <a href="#about" className="transition hover:text-[#795449]">
              About Me
            </a>
          </nav>

          <a
            href="#contact"
            className="rounded-full bg-[#795449] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#604237]"
          >
            Contact Me
          </a>
        </div>
      </header>

      {/* Hero */}
      <section className="mx-auto grid max-w-7xl items-center gap-10 px-6 py-12 md:py-16 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16 lg:px-10">
        <div>
          <div className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-[#E9DCD3] bg-[#FCF8F5] px-4 py-2">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-500 opacity-60" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-green-500" />
            </span>
            <span className="text-xs font-medium text-[#78675F]">
              Available for remote opportunities
            </span>
          </div>

          <h1 className="mb-5 whitespace-nowrap text-4xl font-semibold tracking-tight text-[#392D29] sm:text-5xl lg:text-6xl">
            Salaam Ridwat<span className="text-[#956B5B]">.</span>
          </h1>

          <h2 className="mb-5 max-w-xl text-2xl font-medium leading-snug text-[#795449] sm:text-3xl">
            Remote support for the work that keeps your business moving.
          </h2>

          <p className="max-w-xl text-base leading-7 text-[#78675F]">
            Administrative support, data management and research, from someone
            who can also build websites.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#work"
              className="rounded-full bg-[#795449] px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-[#604237]"
            >
              See My Work
            </a>

            <a
              href="#contact"
              className="rounded-full border border-[#CDB8AB] px-7 py-3.5 text-sm font-semibold text-[#795449] transition hover:bg-[#F0E4DC]"
            >
              Get in Touch
            </a>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[390px] lg:ml-auto">
          <div className="absolute -right-3 -top-3 h-full w-full rounded-[2rem] border border-[#DCC8BC]" />
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-[#F0E4DC]">
            <Image
              src="/ridwat.jpg"
              alt="Salaam Ridwat"
              fill
              priority
              className="object-cover"
              sizes="(max-width: 768px) 90vw, 390px"
            />
          </div>
        </div>
      </section>

      {/* Support Areas */}
      <section id="support" className="bg-[#F0E4DC] px-6 py-20 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 max-w-2xl">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#956B5B]">
              What I Do
            </p>
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              How I can support your work.
            </h2>
            <p className="mt-4 leading-7 text-[#78675F]">
              Practical support across the tasks that take time, require
              attention and keep things moving.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {supportAreas.map((area) => (
              <article
                key={area.number}
                className="flex flex-col rounded-2xl border border-[#E5D5CA] bg-[#FCF8F5] p-7"
              >
                <span className="mb-8 text-sm font-semibold text-[#A98776]">
                  {area.number}
                </span>

                <h3 className="mb-4 text-xl font-semibold text-[#392D29]">
                  {area.title}
                </h3>

                <p className="mb-7 flex-1 text-sm leading-7 text-[#78675F]">
                  {area.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {area.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-[#F0E4DC] px-3 py-2 text-xs font-medium text-[#795449]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>

          <div className="mt-8 rounded-2xl border border-[#DCC8BC] bg-[#F8F1EC] p-6 sm:flex sm:items-center sm:justify-between sm:gap-8">
            <div>
              <p className="mb-2 text-sm font-semibold text-[#795449]">
                My technical edge
              </p>
              <h3 className="text-xl font-semibold">Web Development</h3>
              <p className="mt-2 max-w-2xl text-sm leading-7 text-[#78675F]">
                With over three years of experience building websites and
                applications, I can also help with website updates, fixes and
                development projects.
              </p>
            </div>

            <span className="mt-5 shrink-0 text-sm font-semibold text-[#956B5B] sm:mt-0">
              Next.js · React · JavaScript
            </span>
          </div>
        </div>
      </section>

      {/* Selected Work */}
      <section id="work" className="px-6 py-20 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 max-w-2xl">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#956B5B]">
              Portfolio
            </p>
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              A look at my work.
            </h2>
            <p className="mt-4 leading-7 text-[#78675F]">
              A selection of projects that reflect my experience in data,
              research and web development.
            </p>
          </div>

          <WorkSection />
        </div>
      </section>

      {/* About */}
      <section id="about" className="bg-[#F0E4DC] px-6 py-20 lg:px-10">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-24">
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#956B5B]">
              Beyond the Work
            </p>
            <h2 className="text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
              Meet the person behind the work.
            </h2>
          </div>

          <div className="space-y-5 text-base leading-8 text-[#78675F]">
            <p>
              Hello again! I&apos;m Salaam Ridwat, a remote support
              professional and web developer who enjoys helping people bring
              structure and clarity to their work.
            </p>

            <p>
              My experience spans administrative support, data organisation,
              online research and web development. I enjoy learning, solving
              problems and finding practical ways to get things done.
            </p>

            <p>
              I believe in being dependable, communicating clearly and taking
              ownership of the tasks entrusted to me. When we work together,
              you can expect someone who takes your work seriously.
            </p>
          </div>
        </div>
      </section>

      {/* Remote Setup */}
      <section className="px-6 py-20 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 max-w-2xl">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#956B5B]">
              Reliability
            </p>
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              Ready for remote work.
            </h2>
            <p className="mt-4 leading-7 text-[#78675F]">
              I have a dedicated workspace, a dependable computer and internet
              arrangements to support productive remote work.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <button
              type="button"
              onClick={() => setSelectedSetup("computer")}
              className="group overflow-hidden rounded-2xl border border-[#E9DCD3] bg-[#FCF8F5] text-left transition hover:shadow-lg"
            >
              <div className="relative aspect-[16/9] bg-[#F0E4DC]">
                <Image
                  src="/sample4.png"
                  alt="Computer specifications and workstation"
                  fill
                  className="object-contain p-3 transition duration-300 group-hover:scale-[1.02]"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>

              <div className="flex items-center justify-between gap-3 p-5">
                <div>
                  <h3 className="font-semibold">Computer Setup</h3>
                  <p className="mt-2 text-sm text-[#78675F]">
                    My workstation and computer specifications.
                  </p>
                </div>
                <span className="shrink-0 text-sm font-medium text-[#956B5B]">
                  View full image ↗
                </span>
              </div>
            </button>

            <button
              type="button"
              onClick={() => setSelectedSetup("internet")}
              className="group overflow-hidden rounded-2xl border border-[#E9DCD3] bg-[#FCF8F5] text-left transition hover:shadow-lg"
            >
              <div className="relative aspect-[16/9] bg-[#F0E4DC]">
                <Image
                  src="/sample3.png"
                  alt="Internet speed test results"
                  fill
                  className="object-contain p-3 transition duration-300 group-hover:scale-[1.02]"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>

              <div className="flex items-center justify-between gap-3 p-5">
                <div>
                  <h3 className="font-semibold">Internet Connection</h3>
                  <p className="mt-2 text-sm text-[#78675F]">
                    Internet speed test results from my remote workspace.
                  </p>
                </div>
                <span className="shrink-0 text-sm font-medium text-[#956B5B]">
                  View full image ↗
                </span>
              </div>
            </button>
          </div>
        </div>
      </section>

      {/* Image Modal */}
      {selectedSetup && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          onClick={() => setSelectedSetup(null)}
          role="presentation"
        >
          <div
            className="relative flex h-full max-h-[90vh] w-full max-w-5xl items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedSetup(null)}
              aria-label="Close image"
              className="absolute -right-2 -top-2 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white text-2xl text-[#392D29] shadow-lg transition hover:bg-[#F0E4DC] sm:right-0 sm:top-0"
            >
              &times;
            </button>

            <Image
              src={
                selectedSetup === "computer"
                  ? "/sample4.png"
                  : "/sample3.png"
              }
              alt={
                selectedSetup === "computer"
                  ? "Full computer specifications"
                  : "Full internet speed test results"
              }
              width={1600}
              height={1200}
              className="max-h-[85vh] w-auto max-w-full rounded-lg object-contain"
              sizes="100vw"
            />
          </div>
        </div>
      )}

      {/* Contact */}
      <section id="contact" className="px-6 pb-20 lg:px-10">
        <div className="mx-auto max-w-7xl rounded-[2rem] bg-[#795449] px-7 py-14 text-center text-[#FCF8F5] sm:px-14 sm:py-20">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#E6CFC1]">
            Let&apos;s Connect
          </p>

          <h2 className="mx-auto max-w-2xl text-3xl font-semibold leading-tight tracking-tight sm:text-5xl">
            Let&apos;s make your work a little easier.
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-[#F0E4DC]">
            Have a task, project or remote opportunity in mind? I&apos;d love
            to hear from you.
          </p>

          <a
            href="mailto:okunlolaridwanat@gmail.com?subject=Let's%20Connect"
            className="mt-8 inline-flex rounded-full bg-[#FCF8F5] px-8 py-4 text-sm font-semibold text-[#795449] transition hover:bg-[#F0E4DC]"
          >
            Email Me
          </a>

          <p className="mt-5 text-sm text-[#E6CFC1]">
            okunlolaridwanat@gmail.com
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#E9DCD3] px-6 py-7 lg:px-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 text-sm text-[#78675F] sm:flex-row">
          <a
            href="#top"
            className="text-xl font-bold tracking-tight text-[#795449]"
          >
            SR.
          </a>

          <p>© 2026 Salaam Ridwat. All rights reserved.</p>

          <a
            href="#top"
            className="font-medium transition hover:text-[#795449]"
          >
            Back to top ↑
          </a>
        </div>
      </footer>
    </main>
  );
}
