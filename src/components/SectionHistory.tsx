import React, { useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { DANCE_COMPARISON, HISTORY_ERAS } from '../data/tariData';
import { ResilientImage } from './ResilientImage';

export const SectionHistory: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const currentEra = HISTORY_ERAS[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev > 0 ? prev - 1 : HISTORY_ERAS.length - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev < HISTORY_ERAS.length - 1 ? prev + 1 : 0));
  };

  return (
    <section id="sejarah" className="py-16 lg:py-24 bg-[#F3EFE8] border-b border-[#DED6C8]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="font-mono text-xs tracking-widest uppercase text-[#7C3F12] mb-2">
              Bagian 02 · Lintasan Sejarah
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1C1917] leading-tight">
              Sejarah Singkat Perkembangan Tari Tradisional di Indonesia
            </h2>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handlePrev}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium bg-[#FFFFFF] border border-[#DED6C8] rounded-md text-[#1C1917] hover:bg-[#FAF7F2] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Babak Sebelumnya</span>
            </button>
            <button
              type="button"
              onClick={handleNext}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium bg-[#1C1917] text-[#FAF7F2] rounded-md hover:bg-[#292524] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Babak Berikutnya</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-8" role="tablist" aria-label="Era Sejarah Tari Nusantara">
          {HISTORY_ERAS.map((era, index) => {
            const isSelected = index === activeIndex;
            return (
              <button
                key={era.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveIndex(index)}
                className={`text-left p-4 rounded-lg border transition-colors duration-150 cursor-pointer ${
                  isSelected
                    ? 'bg-[#FFFFFF] border-[#7C3F12] shadow-sm'
                    : 'bg-[#FAF7F2]/80 border-[#DED6C8] hover:bg-[#FFFFFF]'
                }`}
              >
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className={isSelected ? 'text-[#7C3F12] font-medium' : 'text-[#57534E]'}>
                    Babak {era.order}
                  </span>
                  <span className="text-[#78716C] tabular-nums">{index + 1}/4</span>
                </div>
                <p className="font-serif text-lg font-semibold text-[#1C1917] mt-1.5 leading-snug">
                  {era.title.split('&')[0].trim()}
                </p>
                <p className="text-xs text-[#57534E] mt-1 truncate">{era.period}</p>
              </button>
            );
          })}
        </div>

        <div className="bg-[#FFFFFF] border border-[#DED6C8] rounded-lg p-6 sm:p-8 lg:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            <div className={currentEra.image ? 'lg:col-span-7' : 'lg:col-span-12'}>
              <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#7C3F12]">
                <span>BABAK {currentEra.order}</span>
                <span aria-hidden="true">·</span>
                <span>{currentEra.period}</span>
              </div>

              <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1C1917] mt-2">
                {currentEra.title}
              </h3>
              <p className="text-sm sm:text-base font-medium text-[#57534E] mt-1">
                {currentEra.subtitle}
              </p>

              <p className="mt-5 text-base leading-[1.75] text-[#1C1917]">{currentEra.context}</p>

              <div className="mt-6 pt-6 border-t border-[#DED6C8]">
                <h4 className="text-xs font-mono uppercase tracking-wider text-[#57534E] mb-3">
                  Ciri Utama Perkembangan
                </h4>
                <ul className="space-y-2.5">
                  {currentEra.keyCharacteristics.map((point) => (
                    <li key={point} className="text-sm leading-relaxed text-[#57534E] flex items-start gap-2.5">
                      <span className="font-mono text-xs text-[#7C3F12] mt-1" aria-hidden="true">
                        —
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 pt-6 border-t border-[#DED6C8]">
                <h4 className="text-xs font-mono uppercase tracking-wider text-[#57534E] mb-3">
                  Contoh Karya & Warisan Era Ini
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {currentEra.featuredDances.map((dance) => (
                    <div key={dance.name} className="p-3.5 rounded-md bg-[#FAF7F2] border border-[#DED6C8]">
                      <p className="font-serif text-lg font-semibold text-[#1C1917] leading-snug">
                        {dance.name}
                      </p>
                      <p className="text-xs text-[#7C3F12] mt-0.5">{dance.origin}</p>
                      <p className="text-xs text-[#57534E] mt-2 leading-relaxed">{dance.role}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {currentEra.image && (
              <div className="lg:col-span-5">
                <ResilientImage
                  src={currentEra.image}
                  alt={currentEra.title}
                  caption={currentEra.imageCaption}
                  aspectClass="aspect-[4/3]"
                />
              </div>
            )}
          </div>
        </div>

        <div className="mt-10 bg-[#FFFFFF] border border-[#DED6C8] rounded-lg overflow-hidden">
          <div className="px-6 py-5 border-b border-[#DED6C8] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h3 className="font-serif text-2xl font-semibold text-[#1C1917]">
                Perbandingan Dua Aliran Besar: Tari Klasik Istana & Tari Rakyat
              </h3>
              <p className="text-sm text-[#57534E] mt-0.5">
                Warisan sejarah kerajaan melahirkan dua jalur ekspresi yang saling melengkapi hingga kini.
              </p>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#DED6C8] bg-[#FAF7F2] text-xs font-mono uppercase tracking-wider text-[#57534E]">
                  <th className="py-3.5 px-6 font-medium">Aspek</th>
                  <th className="py-3.5 px-6 font-medium">Tari Klasik Istana (Keraton)</th>
                  <th className="py-3.5 px-6 font-medium">Tari Rakyat (Folklore)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#DED6C8] text-sm">
                {DANCE_COMPARISON.map((row) => (
                  <tr key={row.aspect} className="hover:bg-[#FAF7F2]/60 transition-colors">
                    <td className="py-4 px-6 font-medium text-[#1C1917] whitespace-nowrap">
                      {row.aspect}
                    </td>
                    <td className="py-4 px-6 text-[#57534E] leading-relaxed">{row.klasikIstana}</td>
                    <td className="py-4 px-6 text-[#57534E] leading-relaxed">{row.tariRakyat}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
};
