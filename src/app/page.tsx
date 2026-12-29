"use client";

import React, { useState } from "react";
import { Camera, MapPin, Video, Check, MessageCircle, X, Maximize2, Compass } from "lucide-react";

const WHATSAPP_NUMBER = "67570000000"; // Replace with your PNG WhatsApp number

type Category = "All" | "Land & Mapping" | "Commercial" | "Events" | "Landscapes";

interface PortfolioItem {
  id: number;
  title: string;
  location: string;
  category: Exclude<Category, "All">;
  imageUrl: string;
  specs: string;
}

const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 1,
    title: "Bulolo Valley Canopy & Ridges",
    location: "Bulolo, Morobe",
    category: "Landscapes",
    imageUrl: "https://unsplash.com",
    specs: "4K HDR • 120m Altitude",
  },
  {
    id: 2,
    title: "Commercial Yard & Site Progress",
    location: "Lae, Morobe",
    category: "Commercial",
    imageUrl: "https://unsplash.com",
    specs: "20MP RAW • Top-Down Overview",
  },
  {
    id: 3,
    title: "Customary Land & Boundary Survey",
    location: "Morobe Province",
    category: "Land & Mapping",
    imageUrl: "https://unsplash.com",
    specs: "Orthomosaic Grid • GPS Tagged",
  },
  {
    id: 4,
    title: "Coastal Gathering & Waterfront",
    location: "Huon Gulf, Morobe",
    category: "Events",
    imageUrl: "https://unsplash.com",
    specs: "4K 60fps • Golden Hour",
  },
  {
    id: 5,
    title: "Highland Road Corridor Inspection",
    location: "Wau-Bulolo Highway",
    category: "Land & Mapping",
    imageUrl: "https://unsplash.com",
    specs: "Terrain Follow • High-Res Stills",
  },
  {
    id: 6,
    title: "Industrial Warehouse & Port Logistics",
    location: "Lae Tidal Basin",
    category: "Commercial",
    imageUrl: "https://unsplash.com",
    specs: "Wide Angle • Promotional Reel",
  },
];

const PACKAGES = [
  {
    name: "Essential Aerial",
    price: "K450",
    subtitle: "Quick property shots, social media & small events",
    features: [
      "Up to 30 minutes flight time (1 location)",
      "12 high-resolution edited aerial photos",
      "1 short vertical reel (30 sec, 1080p/4K)",
      "Digital delivery via Google Drive",
    ],
    featured: false,
  },
  {
    name: "Commercial & Events Pro",
    price: "K950",
    subtitle: "Businesses, construction updates & full events",
    features: [
      "Up to 90 minutes flight time (up to 2 batteries)",
      "30+ high-resolution edited aerial photos",
      "2-minute edited 4K highlight video with color grade",
      "Raw footage backup available on request",
    ],
    featured: true,
  },
  {
    name: "Land, Forestry & Mapping",
    price: "K1,600+",
    subtitle: "Site surveys, boundary visuals & project monitoring",
    features: [
      "Half-day on-site aerial coverage",
      "High-resolution 2D orthomosaic map / stitched overview",
      "GPS-tagged inspection photos & boundary markers",
      "Custom quote for remote travel outside Bulolo/Lae",
    ],
    featured: false,
  },
];

export default function MangiBultaunPage() {
  const [selectedCategory, setSelectedCategory] = useState<Category>("All");
  const [lightboxItem, setLightboxItem] = useState<PortfolioItem | null>(null);

  const categories: Category[] = ["All", "Land & Mapping", "Commercial", "Events", "Landscapes"];

  const filteredItems =
    selectedCategory === "All"
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter((item) => item.category === selectedCategory);

  const getWhatsAppLink = (packageName?: string) => {
    const text = packageName
      ? `Hi MangiBultaun! I'd like to book or ask about the "${packageName}" drone package.`
      : "Hi MangiBultaun! I'd like to inquire about drone photography/video services.";
    return `https://wa.me{WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 font-sans">
      {/* Navigation */}
      <nav className="sticky top-0 z-40 border-b border-zinc-800/80 bg-zinc-950/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
          <div className="flex items-center gap-2">
            <Compass className="h-6 w-6 text-emerald-400" />
            <span className="text-xl font-bold tracking-wider uppercase">
              Mangi<span className="text-emerald-400">Bultaun</span>
            </span>
          </div>
          <div className="hidden gap-8 text-sm font-medium text-zinc-300 md:flex">
            <a href="#portfolio" className="hover:text-emerald-400 transition">Portfolio</a>
            <a href="#packages" className="hover:text-emerald-400 transition">Packages</a>
            <a href="#about" className="hover:text-emerald-400 transition">Capabilities</a>
          </div>
          <a
            href={getWhatsAppLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-emerald-500 px-4 py-2 text-sm font-semibold text-zinc-950 hover:bg-emerald-400 transition"
          >
            <MessageCircle className="h-4 w-4" />
            Book a Shoot
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="relative flex min-h-[78vh] items-center justify-center overflow-hidden border-b border-zinc-800">
        <img
          src="https://unsplash.com"
          alt="Aerial drone view over Papua New Guinea terrain"
          className="absolute inset-0 h-full w-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/50 to-transparent" />

        <div className="relative z-10 mx-auto max-w-4xl px-4 text-center">
          <span className="inline-block rounded-full border border-emerald-400/30 bg-emerald-500/10 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-emerald-300">
            Aerial Photography • 4K Video • Land Mapping • PNG
          </span>
          <h1 className="mt-5 text-4xl font-extrabold tracking-tight sm:text-6xl">
            Papua New Guinea From Above
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base text-zinc-300 sm:text-lg">
            <strong>MangiBultaun</strong> delivers crisp aerial photography, cinematic 4K video, and high-resolution land &amp; project mapping across Morobe Province and beyond.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <a
              href="#portfolio"
              className="rounded-lg bg-emerald-500 px-6 py-3 text-sm font-semibold text-zinc-950 hover:bg-emerald-400 transition"
            >
              Explore Aerial Gallery
            </a>
            <a
              href="#packages"
              className="rounded-lg border border-zinc-700 bg-zinc-900/80 px-6 py-3 text-sm font-semibold text-zinc-100 hover:border-zinc-500 transition"
            >
              View PGK Packages
            </a>
          </div>
        </div>
      </header>

      {/* Portfolio Gallery */}
      <section id="portfolio" className="mx-auto max-w-6xl px-4 py-20">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <h2 className="text-3xl font-bold">Featured Aerial Work</h2>
            <p className="mt-2 text-zinc-400">Click any shot to inspect full-screen clarity and capture details.</p>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-full px-4 py-1.5 text-sm font-medium transition ${
                  selectedCategory === cat
                    ? "bg-emerald-500 text-zinc-950"
                    : "bg-zinc-900 text-zinc-300 hover:bg-zinc-800"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Image Grid */}
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              onClick={() => setLightboxItem(item)}
              className="group relative cursor-pointer overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-4">
                <div className="flex items-center justify-between text-xs text-emerald-400">
                  <span>{item.category}</span>
                  <span className="flex items-center gap-1 text-zinc-400">
                    <MapPin className="h-3.5 w-3.5" />
                    {item.location}
                  </span>
                </div>
                <h3 className="mt-1.5 text-lg font-semibold text-zinc-100">{item.title}</h3>
                <p className="mt-1 text-xs text-zinc-400">{item.specs}</p>
              </div>
              <div className="absolute right-3 top-3 rounded-full bg-zinc-950/75 p-2 text-zinc-200 opacity-0 transition group-hover:opacity-100">
                <Maximize2 className="h-4 w-4" />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Packages & Pricing */}
      <section id="packages" className="border-t border-zinc-800 bg-zinc-900/40 py-20">
        <div className="mx-auto max-w-6xl px-4">
          <div className="text-center">
            <h2 className="text-3xl font-bold">Packages &amp; Rates (PGK)</h2>
            <p className="mx-auto mt-2 max-w-xl text-zinc-400">
              Transparent local pricing for property owners, businesses, event organizers, and land projects.
            </p>
          </div>

          <div className="mt-12 grid gap-8 lg:grid-cols-3">
            {PACKAGES.map((pkg) => (
              <div
                key={pkg.name}
                className={`flex flex-col justify-between rounded-2xl border p-8 ${
                  pkg.featured
                    ? "border-emerald-500 bg-zinc-900 shadow-lg shadow-emerald-500/10"
                    : "border-zinc-800 bg-zinc-950"
                }`}
              >
                <div>
                  {pkg.featured && (
                    <span className="mb-3 inline-block rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-400">
                      Most Popular
                    </span>
                  )}
                  <h3 className="text-xl font-bold">{pkg.name}</h3>
                  <p className="mt-1 text-sm text-zinc-400">{pkg.subtitle}</p>
                  <div className="mt-6 text-4xl font-extrabold text-emerald-400">{pkg.price}</div>

                  <ul className="mt-6 space-y-3 text-sm text-zinc-300">
                    {pkg.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href={getWhatsAppLink(pkg.name)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`mt-8 block rounded-lg py-3 text-center text-sm font-semibold transition ${
                    pkg.featured
                      ? "bg-emerald-500 text-zinc-950 hover:bg-emerald-400"
                      : "border border-zinc-700 bg-zinc-900 text-zinc-100 hover:border-emerald-400"
                  }`}
                >
                  Request {pkg.name}
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Capabilities / Why MangiBultaun */}
      <section id="about" className="mx-auto max-w-6xl px-4 py-20">
        <div className="grid gap-8 md:grid-cols-3">
          <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
            <Camera className="h-8 w-8 text-emerald-400" />
            <h3 className="mt-4 text-lg font-bold">High-Resolution Stills</h3>
            <p className="mt-2 text-sm text-zinc-400">
              Sharp, color-graded aerial photos ideal for real estate listings, billboards, company profiles, and print media.
            </p>
          </div>
          <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
            <Video className="h-8 w-8 text-emerald-400" />
            <h3 className="mt-4 text-lg font-bold">Smooth 4K Cinematography</h3>
            <p className="mt-2 text-sm text-zinc-400">
              Stabilized aerial sweeps and dynamic tracking shots formatted for YouTube, Facebook promos, and documentaries.
            </p>
          </div>
          <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
            <MapPin className="h-8 w-8 text-emerald-400" />
            <h3 className="mt-4 text-lg font-bold">Spatial &amp; Site Documentation</h3>
            <p className="mt-2 text-sm text-zinc-400">
              Structured grid flights for land boundary visualization, forestry stands, road corridors, and construction milestones.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-zinc-800 py-8 text-center text-sm text-zinc-500">
        <p>© {new Date().getFullYear()} MangiBultaun Aerial Photography • Morobe Province, Papua New Guinea</p>
      </footer>

      {/* Lightbox Modal */}
      {lightboxItem && (
        <div
          onClick={() => setLightboxItem(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-4xl overflow-hidden rounded-xl border border-zinc-700 bg-zinc-900"
          >
            <button
              onClick={() => setLightboxItem(null)}
              className="absolute right-3 top-3 rounded-full bg-zinc-950/80 p-2 text-zinc-200 hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>
            <img
              src={lightboxItem.imageUrl}
              alt={lightboxItem.title}
              className="max-h-[75vh] w-full object-contain bg-black"
            />
            <div className="flex flex-wrap items-center justify-between gap-4 p-4">
              <div>
                <h4 className="text-lg font-bold">{lightboxItem.title}</h4>
                <p className="text-xs text-zinc-400">
                  {lightboxItem.location} • {lightboxItem.specs}
                </p>
              </div>
              <a
                href={getWhatsAppLink(`Similar shoot to: ${lightboxItem.title}`)}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg bg-emerald-500 px-4 py-2 text-xs font-semibold text-zinc-950 hover:bg-emerald-400"
              >
                Book a Similar Shoot
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
