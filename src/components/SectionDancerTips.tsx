import React, { useEffect, useState } from 'react';
import { CheckCircle2, Circle, RotateCcw } from 'lucide-react';
import { DANCER_TIPS, IMAGES } from '../data/tariData';
import { ResilientImage } from './ResilientImage';

const STORAGE_KEY = 'wiraga_nusantara_practiced_tips';

export const SectionDancerTips: React.FC = () => {
  const [filterCategory, setFilterCategory] = useState<'semua' | 'mental' | 'teknik' | 'disiplin'>('semua');
  const [practicedIds, setPracticedIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? (JSON.parse(saved) as string[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(practicedIds));
    } catch {
      // Ignore storage quota issues in restricted browsing modes
    }
  }, [practicedIds]);

  const togglePracticed = (id: string) => {
    setPracticedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const resetChecklist = () => {
    setPracticedIds([]);
  };

  const visibleTips =
    filterCategory === 'semua'
      ? DANCER_TIPS
      : DANCER_TIPS.filter((tip) => tip.category === filterCategory);

  const completedCount = practicedIds.length;
  const totalCount = DANCER_TIPS.length;

  return (
    <section id="panduan-penari" className="py-16 lg:py-24 bg-[#F3EFE8] border-b border-[#DED6C8]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch mb-12">
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <p className="font-mono text-xs tracking-widest uppercase text-[#7C3F12] mb-2">
                Bagian 04 · Panduan Praktis Seniman
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1C1917] leading-tight">
                10 Tips & Trik Menjadi Penari Tradisional yang Profesional dan Berkarakter
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#57534E]">
                Menjadi penari tradisional tidak hanya soal hafal hitungan gerak. Dibutuhkan ketahanan mental, kendali rasa gugup di panggung, kedewasaan menerima proses latihan, tata rias yang memancarkan karakter, hingga keseimbangan hidup bermasyarakat.
              </p>
            </div>

            {/* Interactive Readiness Journal Bar */}
            <div className="mt-6 p-5 bg-[#FFFFFF] border border-[#DED6C8] rounded-lg">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-2.5">
                <div>
                  <p className="text-xs font-mono uppercase tracking-wider text-[#7C3F12]">
                    Catatan Latihan Pribadi
                  </p>
                  <p className="text-sm font-medium text-[#1C1917] mt-0.5 tabular-nums">
                    {completedCount} dari {totalCount} kebiasaan profesional telah Anda tandai
                  </p>
                </div>
                {completedCount > 0 && (
                  <button
                    type="button"
                    onClick={resetChecklist}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#57534E] bg-[#FAF7F2] border border-[#DED6C8] rounded hover:text-[#1C1917] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Atur Ulang</span>
                  </button>
                )}
              </div>
              <div className="w-full h-2 bg-[#EFECE6] rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#7C3F12] transition-transform duration-300 origin-left"
                  style={{ transform: `scaleX(${completedCount / totalCount})` }}
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <ResilientImage
              src={IMAGES.riasKopi}
              alt="Penari tradisional Indonesia merias wajah di depan cermin kayu sanggar dengan secangkir kopi hangat di meja jati"
              caption="Fig. 5 — Suasana tenang di sanggar: merias karakter dengan lembut serta jeda rehat bersama secangkir kopi setelah latihan."
              aspectClass="aspect-[4/3] lg:h-full"
            />
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <div className="flex flex-wrap gap-1.5 p-1.5 bg-[#EFECE6] border border-[#DED6C8] rounded-lg" role="tablist" aria-label="Kategori Tips Penari">
            {[
              { id: 'semua', label: 'Semua Panduan (10)' },
              { id: 'mental', label: 'Mental & Panggung (4)' },
              { id: 'teknik', label: 'Teknik & Penampilan (3)' },
              { id: 'disiplin', label: 'Disiplin & Keseimbangan (3)' },
            ].map((tab) => {
              const isSelected = filterCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() =>
                    setFilterCategory(tab.id as 'semua' | 'mental' | 'teknik' | 'disiplin')
                  }
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isSelected
                      ? 'bg-[#FFFFFF] text-[#1C1917] shadow-sm border border-[#DED6C8]'
                      : 'text-[#57534E] hover:text-[#1C1917]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 10 Tips Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {visibleTips.map((tip) => {
            const isPracticed = practicedIds.includes(tip.id);
            return (
              <article
                key={tip.id}
                className={`bg-[#FFFFFF] border rounded-lg p-6 sm:p-7 flex flex-col justify-between transition-colors ${
                  isPracticed ? 'border-[#7C3F12]' : 'border-[#DED6C8]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-4 mb-3">
                    <div className="flex items-center gap-2 text-xs font-mono text-[#57534E]">
                      <span className="text-[#7C3F12] font-medium tabular-nums">
                        PILAR {tip.number}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{tip.categoryLabel}</span>
                    </div>

                    <button
                      type="button"
                      onClick={() => togglePracticed(tip.id)}
                      aria-pressed={isPracticed}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        isPracticed
                          ? 'bg-[#7C3F12] text-[#FAF7F2] border-[#7C3F12]'
                          : 'bg-[#FAF7F2] text-[#1C1917] border-[#DED6C8] hover:bg-[#EFECE6]'
                      }`}
                    >
                      {isPracticed ? (
                        <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                      ) : (
                        <Circle className="w-3.5 h-3.5 text-[#78716C]" aria-hidden="true" />
                      )}
                      <span>{isPracticed ? 'Sudah Dipraktikkan' : 'Tandai Latihan'}</span>
                    </button>
                  </div>

                  <h3 className="font-serif text-2xl font-semibold text-[#1C1917] leading-snug">
                    {tip.title}
                  </h3>

                  <p className="mt-2.5 text-sm sm:text-base font-medium text-[#1C1917] leading-relaxed">
                    {tip.corePrinciple}
                  </p>

                  <div className="mt-4 pt-4 border-t border-[#DED6C8]">
                    <p className="text-xs font-mono uppercase tracking-wider text-[#57534E] mb-2.5">
                      Langkah Praktis
                    </p>
                    <ul className="space-y-2">
                      {tip.practicalSteps.map((step) => (
                        <li
                          key={step}
                          className="text-sm text-[#57534E] leading-relaxed flex items-start gap-2.5"
                        >
                          <span className="font-mono text-xs text-[#7C3F12] mt-0.5" aria-hidden="true">
                            —
                          </span>
                          <span>{step}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <p className="mt-5 pt-3.5 border-t border-[#DED6C8] text-xs font-serif italic text-[#57534E]">
                  Refleksi Penari: {tip.reflectionPrompt}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
