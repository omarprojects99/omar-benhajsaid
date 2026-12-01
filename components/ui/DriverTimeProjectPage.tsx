"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { FaArrowLeft, FaArrowRight, FaGithub, FaLocationArrow } from "react-icons/fa";

const galleryImages = [
  {
    fileName: "Screenshot 2026-12-01 044334.png",
    alt: "DriverTime landing page introducing live delivery tracking",
  },
  {
    fileName: "Screenshot 2026-12-01 044346.png",
    alt: "Landing page feature cards for live driver status and return-time estimates",
  },
  {
    fileName: "Screenshot 2026-12-01 044353.png",
    alt: "DriverTime registration form",
  },
  {
    fileName: "Screenshot 2026-12-01 044434.png",
    alt: "Map route from a restaurant to a delivery address",
  },
  {
    fileName: "Screenshot 2026-12-01 044450.png",
    alt: "Driver view with an assigned delivery order",
  },
  {
    fileName: "Screenshot 2026-12-01 044512.png",
    alt: "Driver delivery screen with active location sharing",
  },
  {
    fileName: "Screenshot 2026-12-01 044531.png",
    alt: "Manager dashboard with live map and driver delivery estimates",
  },
  {
    fileName: "Screenshot 2026-12-01 044744.png",
    alt: "Manager form for adding a restaurant driver",
  },
  {
    fileName: "Screenshot 2026-12-01 044813.png",
    alt: "Order form with delivery address and driver assignment",
  },
  {
    fileName: "Screenshot 2026-12-01 044849.png",
    alt: "Restaurant settings with location and next-order preparation time",
  },
  {
    fileName: "Screenshot 2026-12-01 044902.png",
    alt: "Restaurant settings with controls for preparation time",
  },
];

const buildImageSrc = (fileName: string) => `/${encodeURIComponent(fileName)}`;

export default function DriverTimeProjectPage() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [visibleCount, setVisibleCount] = useState(8);

  const visibleImages = galleryImages.slice(0, visibleCount);
  const hasMoreImages = visibleCount < galleryImages.length;

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (!selectedImage) return;
      if (event.key === "Escape") setSelectedImage(null);
      if (event.key === "ArrowRight") nextImage();
      if (event.key === "ArrowLeft") previousImage();
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedImage, activeIndex]);

  const openImage = (index: number) => {
    setActiveIndex(index);
    setSelectedImage(buildImageSrc(galleryImages[index].fileName));
  };

  const nextImage = () => {
    setActiveIndex((prev) => {
      const nextIndex = (prev + 1) % galleryImages.length;
      setSelectedImage(buildImageSrc(galleryImages[nextIndex].fileName));
      return nextIndex;
    });
  };

  const previousImage = () => {
    setActiveIndex((prev) => {
      const previousIndex = (prev - 1 + galleryImages.length) % galleryImages.length;
      setSelectedImage(buildImageSrc(galleryImages[previousIndex].fileName));
      return previousIndex;
    });
  };

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(124,58,237,0.18),_transparent_35%),linear-gradient(135deg,_#020617_0%,_#050816_45%,_#0f172a_100%)] text-white">
      <div className="mx-auto flex max-w-7xl flex-col px-5 py-10 sm:px-10 lg:px-8">
        <Link
          href="/"
          className="mb-8 flex w-fit items-center gap-2 rounded-full border border-purple-500/30 bg-white/5 px-4 py-2 text-sm text-purple-200 transition hover:border-purple-400 hover:bg-purple-500/10"
        >
          <FaArrowLeft />
          Back to portfolio
        </Link>

        <section className="overflow-hidden rounded-[2rem] border border-purple-500/20 bg-black/50 shadow-[0_0_60px_rgba(168,85,247,0.12)]">
          <div className="grid gap-8 p-6 md:grid-cols-[1.1fr_0.9fr] md:p-10">
            <div className="flex flex-col justify-center">
              <span className="mb-4 w-fit rounded-full border border-cyan-400/30 bg-cyan-500/10 px-3 py-1 text-xs uppercase tracking-[0.3em] text-cyan-200">
                Personal project • Portfolio
              </span>
              <h1 className="text-3xl font-black sm:text-4xl lg:text-5xl">
                DriverTime: Live Delivery Tracking for Restaurants
              </h1>
              <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-300">
                A full-stack web application that replaces the phone calls between restaurant managers and delivery drivers. The driver&apos;s phone shares its position during a delivery, and the manager sees a live map, the time left to deliver, the time until the driver is back, and an alert when it is time to start the next order.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <div className="rounded-2xl border border-purple-500/20 bg-purple-500/10 px-4 py-3">
                  <p className="text-xs uppercase tracking-[0.35em] text-purple-200">Role</p>
                  <p className="mt-1 font-semibold">Full-stack developer • Product design</p>
                </div>
                <div className="rounded-2xl border border-purple-500/20 bg-purple-500/10 px-4 py-3">
                  <p className="text-xs uppercase tracking-[0.35em] text-purple-200">Stack</p>
                  <p className="mt-1 font-semibold">ASP.NET Core • Blazor • PostgreSQL</p>
                </div>
              </div>
            </div>

            <div className="overflow-hidden rounded-[1.5rem] border border-white/10 bg-gradient-to-br from-purple-500/20 via-transparent to-cyan-500/20 p-4">
              <img
                src={buildImageSrc(galleryImages[0].fileName)}
                alt={galleryImages[0].alt}
                loading="eager"
                decoding="async"
                fetchPriority="high"
                className="h-[320px] w-full rounded-[1.2rem] object-cover"
              />
            </div>
          </div>
        </section>

        <section className="mt-8 grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="rounded-[2rem] border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
            <h2 className="text-2xl font-semibold text-purple-200">Project story</h2>
            <p className="mt-4 text-base leading-8 text-slate-300">
              Restaurants with their own drivers often lose time because the kitchen does not know when the driver will be back. Managers call the driver to ask where he is and guess when to start the next order. DriverTime turns that guesswork into a live, automatic estimate.
            </p>
            <p className="mt-4 text-base leading-8 text-slate-300">
              The manager dashboard shows every active delivery on a live map, with the time to arrival, the time until the driver returns, and a next-order alert that fires once, a configurable number of minutes before the driver is back. If a phone loses its signal, the driver is marked as &apos;No signal&apos; and the estimate is flagged as outdated. The driver page is built for one hand on a phone: large buttons, one clear action at a time, and a visible indicator whenever location sharing is on.
            </p>
            <p className="mt-4 text-base leading-8 text-slate-300">
              The solution follows a layered architecture (domain, application, infrastructure, web) with role-based access through ASP.NET Core Identity and strict server-side isolation between restaurants. Location is collected only during an active delivery and deleted after 30 days. Routing and address search use OpenRouteService with a fallback estimate, so the app keeps working when the external service is unavailable. It is covered by 90+ automated tests, including headless-browser tests, and deployed with Docker on free cloud hosting.
            </p>
          </div>

          <div className="rounded-[2rem] border border-cyan-400/20 bg-cyan-500/10 p-6 backdrop-blur-xl">
            <h2 className="text-2xl font-semibold text-cyan-200">Automation at the core</h2>
            <ul className="mt-4 space-y-3 text-slate-200">
              <li className="flex gap-3"><span className="mt-2 h-2.5 w-2.5 rounded-full bg-cyan-300" />Calculates arrival and return times automatically from the driver&apos;s live position and the road route.</li>
              <li className="flex gap-3"><span className="mt-2 h-2.5 w-2.5 rounded-full bg-cyan-300" />Sends one next-order alert per delivery, a configurable number of minutes before the driver is back.</li>
              <li className="flex gap-3"><span className="mt-2 h-2.5 w-2.5 rounded-full bg-cyan-300" />Detects lost GPS signal after 60 seconds and marks estimates as outdated or approximate.</li>
              <li className="flex gap-3"><span className="mt-2 h-2.5 w-2.5 rounded-full bg-cyan-300" />Suggests and geocodes addresses while the manager types, with a manual fallback.</li>
              <li className="flex gap-3"><span className="mt-2 h-2.5 w-2.5 rounded-full bg-cyan-300" />Isolates the data of each restaurant on the server and deletes location data after 30 days.</li>
            </ul>

            <div className="mt-6 rounded-2xl border border-white/10 bg-black/20 p-4">
              <p className="text-sm uppercase tracking-[0.35em] text-slate-400">Highlights</p>
              <div className="mt-3 flex flex-wrap gap-2">
                <span className="rounded-full border border-purple-400/20 bg-purple-500/10 px-3 py-1 text-sm text-purple-100">Live GPS tracking</span>
                <span className="rounded-full border border-purple-400/20 bg-purple-500/10 px-3 py-1 text-sm text-purple-100">Automatic ETA</span>
                <span className="rounded-full border border-purple-400/20 bg-purple-500/10 px-3 py-1 text-sm text-purple-100">Next-order alerts</span>
                <span className="rounded-full border border-purple-400/20 bg-purple-500/10 px-3 py-1 text-sm text-purple-100">Role-based security</span>
                <span className="rounded-full border border-purple-400/20 bg-purple-500/10 px-3 py-1 text-sm text-purple-100">Multi-restaurant isolation</span>
                <span className="rounded-full border border-purple-400/20 bg-purple-500/10 px-3 py-1 text-sm text-purple-100">German and English</span>
                <span className="rounded-full border border-purple-400/20 bg-purple-500/10 px-3 py-1 text-sm text-purple-100">Dark and light theme</span>
              </div>
            </div>
          </div>
        </section>

        <section className="mt-8 rounded-[2rem] border border-white/10 bg-black/40 p-6 backdrop-blur-xl">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-sm uppercase tracking-[0.35em] text-purple-200">Gallery</p>
              <h2 className="mt-2 text-2xl font-semibold">Visual walkthrough of the project</h2>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href="https://github.com/omarprojects99/DriverTime"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-full border border-purple-400/20 bg-purple-500/10 px-4 py-2 text-sm text-purple-100 transition hover:bg-purple-500/20"
              >
                <FaGithub />
                View repository
              </a>
              <div className="flex flex-col items-start gap-1">
                <a
                  href="https://drivertime.onrender.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 rounded-full border border-purple-400/20 bg-purple-500/10 px-4 py-2 text-sm text-purple-100 transition hover:bg-purple-500/20"
                >
                  <FaLocationArrow />
                  View live demo
                </a>
                <p className="max-w-64 text-xs text-slate-400">
                  Hosted on a free plan: the first load can take up to a minute while the server wakes up.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {visibleImages.map((image, index) => (
              <button
                key={image.fileName}
                type="button"
                onClick={() => openImage(index)}
                className="group overflow-hidden rounded-[1.25rem] border border-white/10 bg-white/5 text-left"
              >
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={buildImageSrc(image.fileName)}
                    alt={image.alt}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-3 flex items-center gap-2 rounded-full border border-white/20 bg-black/40 px-3 py-1 text-xs uppercase tracking-[0.3em] text-slate-200">
                    <FaLocationArrow />
                    Open preview
                  </div>
                </div>
              </button>
            ))}
          </div>

          {hasMoreImages && (
            <button
              type="button"
              onClick={() => setVisibleCount((prev) => Math.min(prev + 12, galleryImages.length))}
              className="mt-6 inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-gradient-to-r from-cyan-500/20 via-purple-500/15 to-fuchsia-500/20 px-5 py-2.5 text-sm font-semibold text-cyan-100 shadow-[0_0_30px_rgba(34,211,238,0.12)] transition hover:scale-[1.02] hover:border-cyan-300/50 hover:text-white"
            >
              <span className="h-2.5 w-2.5 rounded-full bg-cyan-300 shadow-[0_0_10px_rgba(34,211,238,0.8)]" />
              Load all screenshots
            </button>
          )}
        </section>
      </div>

      {selectedImage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 px-4 py-6 backdrop-blur-sm">
          <div className="relative w-full max-w-6xl rounded-[2rem] border border-white/10 bg-[#020617]/90 p-3 shadow-[0_0_80px_rgba(168,85,247,0.25)]">
            <button
              type="button"
              onClick={() => setSelectedImage(null)}
              className="absolute right-4 top-4 z-10 rounded-full border border-white/10 bg-black/60 px-3 py-2 text-sm text-slate-200"
            >
              Close
            </button>

            <div className="relative overflow-hidden rounded-[1.5rem]">
              <img src={selectedImage} alt={galleryImages[activeIndex].alt} className="max-h-[78vh] w-full object-contain" />
            </div>

            <div className="mt-4 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={previousImage}
                className="flex items-center gap-2 rounded-full border border-purple-400/20 bg-purple-500/10 px-4 py-2 text-sm text-purple-100"
              >
                <FaArrowLeft />
                Previous
              </button>
              <p className="text-sm text-slate-300">{activeIndex + 1} / {galleryImages.length}</p>
              <button
                type="button"
                onClick={nextImage}
                className="flex items-center gap-2 rounded-full border border-purple-400/20 bg-purple-500/10 px-4 py-2 text-sm text-purple-100"
              >
                Next
                <FaArrowRight />
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
