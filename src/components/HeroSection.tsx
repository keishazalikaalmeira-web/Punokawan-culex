import React from 'react';
import { ArrowRight, BookOpen } from 'lucide-react';
import { IMAGES } from '../data/tariData';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  onExploreDefinitions: () => void;
  onJumpToTips: () => void;
}

const ARCHIVE_METRICS = [
  { value: '4 Babak', label: 'Struktur Materi Terpadu' },
  { value: '3.000+', label: 'Ragam Tari Nusantara' },
  { value: '6 Fakta', label: 'Khazanah Langka & UNESCO' },
  { value: '10 Pilar', label: 'Panduan Penari Profesional' },
];

export const HeroSection: React.FC<HeroSectionProps> = ({
  onExploreDefinitions,
  onJumpToTips,
}) => {
  return (
    <section id="beranda" className="pt-10 pb-14 lg:pt-16 lg:pb-20 border-b border-[#DED6C8]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between py-2">
            <div>
              <p className="font-mono text-xs tracking-widest uppercase text-[#7C3F12] mb-4">
                Monograf Edukatif · Budaya Nusantara
              </p>

              <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.5rem] font-semibold leading-[1.1] tracking-tight text-[#1C1917] max-w-xl">
                Seni Tari Tradisional Indonesia: Raga, Irama, dan Jiwa Bangsa
              </h1>

              <p className="mt-5 text-base sm:text-[17px] leading-relaxed text-[#57534E] max-w-xl">
                Telusuri hakikat tari sebagai identitas budaya, lintasan sejarahnya dari ritus prasejarah hingga pengakuan UNESCO, fakta-fakta langka di balik panggung tradisi, serta sepuluh panduan nyata untuk menjadi penari yang berkarakter.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onExploreDefinitions}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-[#FAF7F2] bg-[#7C3F12] hover:bg-[#63310D] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Pelajari Hakikat Tari</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onJumpToTips}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-[#1C1917] bg-[#FFFFFF] border border-[#DED6C8] hover:bg-[#EFECE6] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <BookOpen className="w-4 h-4 text-[#7C3F12]" aria-hidden="true" />
                <span>Panduan Penari (10 Tips)</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col">
            <ResilientImage
              src={IMAGES.hero}
              alt="Penari klasik Jawa di pendopo kayu jati dengan sikap tangan nyekithing dan busana beludru batik"
              caption="Fig. 1 — Penari klasik keraton memperagakan sikap jari nyekithing dalam balutan busana batik dan kebaya beludru di pendopo terbuka."
              aspectClass="aspect-[16/10] lg:h-full lg:min-h-[380px]"
            />
          </div>
        </div>

        <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 border border-[#DED6C8] rounded-lg bg-[#FFFFFF] divide-y lg:divide-y-0 lg:divide-x divide-[#DED6C8]">
          {ARCHIVE_METRICS.map((item) => (
            <div key={item.label} className="p-5 sm:p-6">
              <p className="font-serif text-2xl sm:text-3xl font-semibold text-[#1C1917] tabular-nums">
                {item.value}
              </p>
              <p className="mt-1 text-xs sm:text-sm text-[#57534E]">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
