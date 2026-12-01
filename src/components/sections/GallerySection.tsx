"use client";

import React, { useState } from "react";
import Image from "next/image";
import { X, Camera, ArrowUpRight } from "lucide-react";
import { allGalleryPhotos } from "@/data/gallery";
import { siteConfig } from "@/config/site";

export function GallerySection() {
  const [lightboxImg, setLightboxImg] = useState<{ src: string; alt: string; title: string } | null>(null);
  const photos = allGalleryPhotos.slice(0, 6);

  return (
    <section
      id="gallery"
      className="scroll-mt-20 py-20 sm:py-28 bg-[#101112] text-[#F5F3EE] border-b border-white/10"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-10 border-b border-white/10">
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#C6A66B] block mb-2">
              11 — Inside The Club
            </span>
            <h2 className="font-condensed text-4xl sm:text-6xl font-bold uppercase tracking-tight leading-[0.95]">
              Atmosphere &amp;{" "}
              <span className="font-serif-editorial italic font-semibold lowercase text-[#C6A66B]">
                Community.
              </span>
            </h2>
          </div>

          <a
            href={siteConfig.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#E5C98D] hover:text-[#C8F169] transition-colors shrink-0"
          >
            <Camera className="w-4 h-4" />
            <span>@lezarafitness</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Asymmetrical Masonry Layout */}
        <div className="mt-10 columns-2 md:columns-3 gap-4 space-y-4">
          {photos.map((photo, idx) => (
            <button
              key={photo.id}
              type="button"
              onClick={() =>
                setLightboxImg({ src: photo.image, alt: photo.alt, title: photo.title })
              }
              className={`group relative block w-full overflow-hidden rounded-xl border border-white/10 break-inside-avoid cursor-pointer ${
                idx % 2 === 0 ? "aspect-[4/5]" : "aspect-[16/11]"
              }`}
            >
              <Image
                src={photo.image}
                alt={photo.alt}
                fill
                sizes="(max-width: 768px) 50vw, 33vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105 brightness-[0.88]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                <span className="text-xs font-semibold text-[#F5F3EE] text-left">
                  {photo.title}
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Fullscreen Lightbox */}
      {lightboxImg && (
        <div
          className="fixed inset-0 z-50 bg-[#080909]/95 backdrop-blur-lg flex items-center justify-center p-4"
          onClick={() => setLightboxImg(null)}
        >
          <div
            className="relative max-w-4xl w-full rounded-2xl overflow-hidden border border-[#C6A66B]/30 bg-[#101112]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxImg(null)}
              aria-label="Close lightbox"
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-black/70 text-white flex items-center justify-center hover:bg-[#C6A66B] hover:text-[#080909] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="relative aspect-[16/10] w-full">
              <Image
                src={lightboxImg.src}
                alt={lightboxImg.alt}
                fill
                sizes="90vw"
                className="object-cover"
              />
            </div>
            <div className="p-4 border-t border-white/10 text-xs text-[#E5C98D] font-medium">
              {lightboxImg.title}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
