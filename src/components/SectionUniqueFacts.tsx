import React, { useState } from 'react';
import {
  ARCHIPELAGO_REGIONS,
  MICRO_GESTURES,
  UNIQUE_FACTS,
} from '../data/tariData';
import { ResilientImage } from './ResilientImage';
import { MapPin } from 'lucide-react';

export const SectionUniqueFacts: React.FC = () => {
  const [activeGestureId, setActiveGestureId] = useState<'seledet' | 'nyekithing' | 'ngrayung'>('seledet');
  const [activeRegionId, setActiveRegionId] = useState<string>(ARCHIPELAGO_REGIONS[0].id);

  const activeGesture =
    MICRO_GESTURES.find((g) => g.id === activeGestureId) ?? MICRO_GESTURES[0];
  const activeRegion =
    ARCHIPELAGO_REGIONS.find((r) => r.id === activeRegionId) ?? ARCHIPELAGO_REGIONS[0];

  const visualFacts = UNIQUE_FACTS.filter((f) => Boolean(f.image));
  const editorialFacts = UNIQUE_FACTS.filter((f) => !f.image);

  return (
    <section id="fakta-unik" className="py-16 lg:py-24 border-b border-[#DED6C8]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-12">
          <p className="font-mono text-xs tracking-widest uppercase text-[#7C3F12] mb-2">
            Bagian 03 · Khazanah Langka
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1C1917] leading-tight">
            6 Fakta Unik Seputar Tari Tradisional Indonesia
          </h2>
          <p className="mt-3 text-base text-[#57534E] leading-relaxed">
            Di balik kemegahan panggung dan busana adat, tersimpan filosofi gerak mikro, aturan sakral, hingga pengakuan dunia yang jarang diketahui masyarakat luas.
          </p>
        </div>

        {/* Tier 1: Two Featured Photo Facts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-10">
          {visualFacts.map((fact) => (
            <article
              key={fact.id}
              className="bg-[#FFFFFF] border border-[#DED6C8] rounded-lg p-6 sm:p-7 flex flex-col justify-between"
            >
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#57534E] mb-3">
                  <span className="text-[#7C3F12] font-medium tabular-nums">FAKTA {fact.index}</span>
                  <span aria-hidden="true">·</span>
                  <span>{fact.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{fact.region}</span>
                </div>

                <h3 className="font-serif text-2xl sm:text-[1.65rem] font-semibold text-[#1C1917] leading-snug">
                  {fact.title}
                </h3>
                <p className="mt-2 text-sm font-medium text-[#7C3F12]">{fact.lead}</p>
                <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#57534E]">
                  {fact.explanation}
                </p>
              </div>

              <div className="mt-6">
                {fact.image && (
                  <ResilientImage
                    src={fact.image}
                    alt={fact.title}
                    caption={fact.imageCaption}
                    aspectClass="aspect-[4/3]"
                  />
                )}
                <p className="mt-4 pt-3.5 border-t border-[#DED6C8] text-xs text-[#57534E] leading-relaxed">
                  Catatan Kuratorial: {fact.culturalNote}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* Tier 2: Four Clean Editorial Fact Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-14">
          {editorialFacts.map((fact) => (
            <article
              key={fact.id}
              className="bg-[#FFFFFF] border border-[#DED6C8] rounded-lg p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#57534E] mb-2.5">
                  <span className="text-[#7C3F12] font-medium tabular-nums">FAKTA {fact.index}</span>
                  <span aria-hidden="true">·</span>
                  <span>{fact.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{fact.region}</span>
                </div>
                <h3 className="font-serif text-2xl font-semibold text-[#1C1917] leading-snug">
                  {fact.title}
                </h3>
                <p className="mt-2 text-sm font-medium text-[#1C1917]">{fact.lead}</p>
                <p className="mt-2.5 text-sm leading-relaxed text-[#57534E]">
                  {fact.explanation}
                </p>
              </div>
              <p className="mt-5 pt-3.5 border-t border-[#DED6C8] text-xs text-[#57534E] leading-relaxed">
                Catatan Kuratorial: {fact.culturalNote}
              </p>
            </article>
          ))}
        </div>

        {/* Interactive Labs: Micro-Movement Decoder & Archipelago Explorer */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Micro-Movement Decoder */}
          <div className="lg:col-span-6 bg-[#FFFFFF] border border-[#DED6C8] rounded-lg p-6 sm:p-7">
            <p className="font-mono text-xs uppercase tracking-wider text-[#7C3F12]">
              Laboratorium Gerak Mikro
            </p>
            <h3 className="font-serif text-2xl font-semibold text-[#1C1917] mt-1">
              Dekoder Filosofi Lirikan & Jari Penari
            </h3>
            <p className="text-sm text-[#57534E] mt-1.5 mb-5">
              Pilih salah satu gerak halus untuk melihat skema anatomi serta makna di baliknya.
            </p>

            <div className="flex flex-wrap gap-1.5 p-1 bg-[#EFECE6] border border-[#DED6C8] rounded-lg mb-5">
              {MICRO_GESTURES.map((gesture) => {
                const isSelected = gesture.id === activeGestureId;
                return (
                  <button
                    key={gesture.id}
                    type="button"
                    onClick={() => setActiveGestureId(gesture.id)}
                    className={`flex-1 min-w-[100px] py-2 px-3 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isSelected
                        ? 'bg-[#FFFFFF] text-[#1C1917] shadow-sm border border-[#DED6C8]'
                        : 'text-[#57534E] hover:text-[#1C1917]'
                    }`}
                  >
                    {gesture.name.split(' ')[0]}
                  </button>
                );
              })}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-center p-4 rounded-lg bg-[#FAF7F2] border border-[#DED6C8]">
              <div className="sm:col-span-5 flex items-center justify-center">
                {activeGestureId === 'seledet' && (
                  <svg viewBox="0 0 180 120" className="w-40 h-28" role="img" aria-label="Ilustrasi gerak mata seledet">
                    <path d="M25 60 Q90 22 155 60 Q90 98 25 60 Z" fill="#FFFFFF" stroke="#1C1917" strokeWidth="2" />
                    <circle cx="112" cy="54" r="16" fill="#7C3F12" />
                    <circle cx="116" cy="50" r="6" fill="#1C1917" />
                    <circle cx="119" cy="48" r="2.2" fill="#FFFFFF" />
                    <path d="M75 58 L104 52" stroke="#1D3557" strokeWidth="1.5" strokeDasharray="3 3" />
                    <polygon points="106,52 99,49 100,56" fill="#1D3557" />
                    <text x="90" y="112" textAnchor="middle" fontSize="10" fill="#57534E">
                      Lirikan sudut atas + aksen dagu
                    </text>
                  </svg>
                )}
                {activeGestureId === 'nyekithing' && (
                  <svg viewBox="0 0 180 120" className="w-40 h-28" role="img" aria-label="Ilustrasi sikap jari nyekithing">
                    <path d="M62 100 L66 64 Q68 48 80 42" fill="none" stroke="#1C1917" strokeWidth="2.5" strokeLinecap="round" />
                    <path d="M80 65 Q92 42 102 58 Q96 74 80 65 Z" fill="#7C3F12" fillOpacity="0.16" stroke="#7C3F12" strokeWidth="2" />
                    <path d="M98 56 Q116 34 128 42" fill="none" stroke="#1C1917" strokeWidth="2" strokeLinecap="round" />
                    <path d="M100 64 Q122 50 134 58" fill="none" stroke="#1C1917" strokeWidth="2" strokeLinecap="round" />
                    <circle cx="91" cy="59" r="3" fill="#7C3F12" />
                    <text x="90" y="112" textAnchor="middle" fontSize="10" fill="#57534E">
                      Ibu jari + jari tengah melingkar
                    </text>
                  </svg>
                )}
                {activeGestureId === 'ngrayung' && (
                  <svg viewBox="0 0 180 120" className="w-40 h-28" role="img" aria-label="Ilustrasi sikap jari ngrayung">
                    <rect x="74" y="64" width="32" height="34" rx="8" fill="#EFECE6" stroke="#1C1917" strokeWidth="2" />
                    <line x1="78" y1="64" x2="76" y2="26" stroke="#1C1917" strokeWidth="2.2" strokeLinecap="round" />
                    <line x1="86" y1="64" x2="86" y2="20" stroke="#1C1917" strokeWidth="2.2" strokeLinecap="round" />
                    <line x1="94" y1="64" x2="95" y2="22" stroke="#1C1917" strokeWidth="2.2" strokeLinecap="round" />
                    <line x1="102" y1="64" x2="105" y2="30" stroke="#1C1917" strokeWidth="2.2" strokeLinecap="round" />
                    <path d="M74 84 Q60 76 74 68" fill="none" stroke="#7C3F12" strokeWidth="2.5" strokeLinecap="round" />
                    <text x="90" y="112" textAnchor="middle" fontSize="10" fill="#57534E">
                      4 jari rapat tegak, ibu jari tertekuk
                    </text>
                  </svg>
                )}
              </div>

              <div className="sm:col-span-7 space-y-2">
                <p className="text-xs font-mono text-[#7C3F12]">{activeGesture.origin}</p>
                <h4 className="font-serif text-xl font-semibold text-[#1C1917]">
                  {activeGesture.name}
                </h4>
                <p className="text-xs text-[#57534E]">
                  Fokus Tubuh: <span className="text-[#1C1917] font-medium">{activeGesture.bodyPart}</span>
                </p>
                <p className="text-sm text-[#1C1917] leading-relaxed">{activeGesture.philosophy}</p>
                <p className="text-xs text-[#57534E] leading-relaxed pt-1">
                  Teknik: {activeGesture.techniqueNote}
                </p>
              </div>
            </div>
          </div>

          {/* Archipelago Region Explorer */}
          <div className="lg:col-span-6 bg-[#FFFFFF] border border-[#DED6C8] rounded-lg p-6 sm:p-7">
            <p className="font-mono text-xs uppercase tracking-wider text-[#7C3F12]">
              Peta Ragam Tari Nusantara
            </p>
            <h3 className="font-serif text-2xl font-semibold text-[#1C1917] mt-1">
              Sebaran Kekayaan Tari dari Sabang sampai Merauke
            </h3>
            <p className="text-sm text-[#57534E] mt-1.5 mb-5">
              Pilih kawasan kepulauan untuk melihat ragam karakter gerak dan tarian khasnya.
            </p>

            <div className="flex flex-wrap gap-2 mb-5">
              {ARCHIPELAGO_REGIONS.map((region) => {
                const isSelected = region.id === activeRegionId;
                return (
                  <button
                    key={region.id}
                    type="button"
                    onClick={() => setActiveRegionId(region.id)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isSelected
                        ? 'bg-[#1D3557] text-[#FAF7F2] border-[#1D3557]'
                        : 'bg-[#FAF7F2] text-[#1C1917] border-[#DED6C8] hover:bg-[#EFECE6]'
                    }`}
                  >
                    <MapPin className="w-3 h-3" aria-hidden="true" />
                    <span>{region.name}</span>
                  </button>
                );
              })}
            </div>

            <div className="p-5 rounded-lg bg-[#FAF7F2] border border-[#DED6C8]">
              <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3 border-b border-[#DED6C8]">
                <h4 className="font-serif text-2xl font-semibold text-[#1C1917]">
                  {activeRegion.name}
                </h4>
                <span className="font-mono text-xs text-[#7C3F12] tabular-nums">
                  {activeRegion.estimatedDances}
                </span>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-[#57534E]">
                {activeRegion.characteristics}
              </p>

              <div className="mt-4 pt-3 border-t border-[#DED6C8]">
                <p className="text-xs font-mono uppercase tracking-wider text-[#57534E] mb-2">
                  Tarian Khas Kawasan
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {activeRegion.signatureDances.map((dance) => (
                    <div
                      key={dance}
                      className="text-sm text-[#1C1917] py-1.5 px-3 bg-[#FFFFFF] border border-[#DED6C8] rounded"
                    >
                      {dance}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
