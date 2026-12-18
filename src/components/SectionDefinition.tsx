import React, { useState } from 'react';
import { CULTURAL_LENSES, TRILOGI_TATA_TARI } from '../data/tariData';
import { Check } from 'lucide-react';

export const SectionDefinition: React.FC = () => {
  const [activePillarId, setActivePillarId] = useState<'wiraga' | 'wirama' | 'wirasa'>('wiraga');
  const [activeLensId, setActiveLensId] = useState<'identitas' | 'ekspresi' | 'sosial'>('identitas');

  const activePillar =
    TRILOGI_TATA_TARI.find((item) => item.id === activePillarId) ?? TRILOGI_TATA_TARI[0];
  const activeLens =
    CULTURAL_LENSES.find((item) => item.id === activeLensId) ?? CULTURAL_LENSES[0];

  return (
    <section id="hakikat" className="py-16 lg:py-24 border-b border-[#DED6C8]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-12">
          <p className="font-mono text-xs tracking-widest uppercase text-[#7C3F12] mb-2">
            Bagian 01 · Definisi & Hakikat
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1C1917] leading-tight">
            Definisi dan Hakikat Tari Tradisional Indonesia
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-7 space-y-6">
            <p className="text-base sm:text-[17px] leading-[1.8] text-[#1C1917] first-letter:text-5xl first-letter:font-serif first-letter:font-semibold first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:text-[#7C3F12]">
              Tari tradisional adalah seni gerak tubuh manusia yang berirama, lahir dari endapan budaya suatu daerah, dan diwariskan secara turun-temurun dengan pakem, nilai filosofis, serta norma adat tertentu. Di Indonesia, tari bukan sekadar rangkaian langkah yang indah dipandang, melainkan bahasa tubuh kolektif yang merekam cara masyarakat memaknai alam, sesama manusia, dan Sang Pencipta.
            </p>

            <p className="text-base leading-[1.75] text-[#57534E]">
              Setiap tarian tradisional berkembang dalam ekosistem sosialnya sendiri. Ia menyatu dengan tata musik daerah (seperti gamelan, tifa, atau talempong), seni kriya busana, sastra lisan, hingga tata upacara adat. Karena itulah, menyaksikan satu tarian tradisional sesungguhnya berarti membaca peta nilai dan jati diri masyarakat pemiliknya.
            </p>

            <blockquote className="py-6 my-8 border-y border-[#DED6C8]">
              <p className="font-serif italic text-xl sm:text-2xl leading-relaxed text-[#1C1917]">
                “Gerak tari tradisional tidak berhenti pada kelenturan raga; ia adalah ruang hening tempat identitas budaya dan suara batin masyarakat bertemu secara utuh.”
              </p>
              <footer className="mt-3 text-xs font-mono uppercase tracking-wider text-[#57534E]">
                Prinsip Dasar Estetika Tari Nusantara
              </footer>
            </blockquote>

            <div>
              <h3 className="font-serif text-2xl font-semibold text-[#1C1917] mb-3">
                Peran Tari Tradisional dalam Kehidupan Masyarakat
              </h3>
              <p className="text-sm text-[#57534E] mb-5">
                Pilih sudut pandang di bawah untuk melihat bagaimana tari tradisional bekerja sebagai identitas sekaligus media ekspresi masyarakat.
              </p>

              <div className="flex flex-wrap gap-1.5 p-1.5 bg-[#EFECE6] rounded-lg border border-[#DED6C8] mb-5" role="tablist" aria-label="Peran Tari Tradisional">
                {CULTURAL_LENSES.map((lens) => {
                  const isActive = lens.id === activeLensId;
                  return (
                    <button
                      key={lens.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveLensId(lens.id)}
                      className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                        isActive
                          ? 'bg-[#FFFFFF] text-[#1C1917] shadow-sm border border-[#DED6C8]'
                          : 'text-[#57534E] hover:text-[#1C1917]'
                      }`}
                    >
                      {lens.id === 'identitas' && 'Identitas Budaya'}
                      {lens.id === 'ekspresi' && 'Media Ekspresi'}
                      {lens.id === 'sosial' && 'Perekat Sosial'}
                    </button>
                  );
                })}
              </div>

              <div className="p-6 bg-[#FFFFFF] border border-[#DED6C8] rounded-lg">
                <p className="text-xs font-mono uppercase tracking-wider text-[#7C3F12]">
                  {activeLens.subtitle}
                </p>
                <h4 className="font-serif text-2xl font-semibold text-[#1C1917] mt-1">
                  {activeLens.title}
                </h4>
                <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#57534E]">
                  {activeLens.description}
                </p>
                <ul className="mt-5 pt-4 border-t border-[#DED6C8] space-y-2.5">
                  {activeLens.concreteExamples.map((example) => (
                    <li key={example} className="flex items-start gap-2.5 text-sm text-[#1C1917]">
                      <Check className="w-4 h-4 text-[#7C3F12] shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{example}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <aside className="lg:col-span-5 bg-[#FFFFFF] border border-[#DED6C8] rounded-lg p-6 sm:p-7">
            <div className="pb-4 border-b border-[#DED6C8]">
              <p className="font-mono text-xs uppercase tracking-wider text-[#7C3F12]">
                Eksplorasi Interaktif
              </p>
              <h3 className="font-serif text-2xl font-semibold text-[#1C1917] mt-1">
                Trilogi Hakikat Tari: Wiraga, Wirama, Wirasa
              </h3>
              <p className="text-sm text-[#57534E] mt-1.5">
                Klik setiap pilar untuk memahami anatomi kesempurnaan gerak dalam tari tradisional.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-2 my-5">
              {TRILOGI_TATA_TARI.map((pillar) => {
                const isSelected = pillar.id === activePillarId;
                return (
                  <button
                    key={pillar.id}
                    type="button"
                    onClick={() => setActivePillarId(pillar.id)}
                    className={`py-2.5 px-3 rounded-md text-sm font-medium border transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                      isSelected
                        ? 'bg-[#1D3557] text-[#FAF7F2] border-[#1D3557]'
                        : 'bg-[#FAF7F2] text-[#1C1917] border-[#DED6C8] hover:bg-[#EFECE6]'
                    }`}
                  >
                    {pillar.title}
                  </button>
                );
              })}
            </div>

            <div className="p-4 rounded-lg bg-[#FAF7F2] border border-[#DED6C8] mb-5">
              <svg
                viewBox="0 0 320 140"
                className="w-full h-32"
                role="img"
                aria-label={`Diagram konseptual hubungan ${activePillar.title} dengan unsur tari lainnya`}
              >
                <line x1="80" y1="95" x2="160" y2="35" stroke="#DED6C8" strokeWidth="1.5" />
                <line x1="240" y1="95" x2="160" y2="35" stroke="#DED6C8" strokeWidth="1.5" />
                <line x1="80" y1="95" x2="240" y2="95" stroke="#DED6C8" strokeWidth="1.5" />

                <g>
                  <circle
                    cx="160"
                    cy="35"
                    r={activePillarId === 'wirasa' ? 24 : 18}
                    fill={activePillarId === 'wirasa' ? '#7C3F12' : '#EFECE6'}
                    stroke="#7C3F12"
                    strokeWidth="1.5"
                  />
                  <text
                    x="160"
                    y="39"
                    textAnchor="middle"
                    fontSize="11"
                    fontWeight="600"
                    fill={activePillarId === 'wirasa' ? '#FAF7F2' : '#1C1917'}
                  >
                    Wirasa
                  </text>
                </g>

                <g>
                  <circle
                    cx="80"
                    cy="95"
                    r={activePillarId === 'wiraga' ? 24 : 18}
                    fill={activePillarId === 'wiraga' ? '#7C3F12' : '#EFECE6'}
                    stroke="#7C3F12"
                    strokeWidth="1.5"
                  />
                  <text
                    x="80"
                    y="99"
                    textAnchor="middle"
                    fontSize="11"
                    fontWeight="600"
                    fill={activePillarId === 'wiraga' ? '#FAF7F2' : '#1C1917'}
                  >
                    Wiraga
                  </text>
                </g>

                <g>
                  <circle
                    cx="240"
                    cy="95"
                    r={activePillarId === 'wirama' ? 24 : 18}
                    fill={activePillarId === 'wirama' ? '#7C3F12' : '#EFECE6'}
                    stroke="#7C3F12"
                    strokeWidth="1.5"
                  />
                  <text
                    x="240"
                    y="99"
                    textAnchor="middle"
                    fontSize="11"
                    fontWeight="600"
                    fill={activePillarId === 'wirama' ? '#FAF7F2' : '#1C1917'}
                  >
                    Wirama
                  </text>
                </g>
              </svg>
            </div>

            <div>
              <p className="font-mono text-xs text-[#7C3F12]">{activePillar.sanskritRoot}</p>
              <h4 className="font-serif text-2xl font-semibold text-[#1C1917] mt-1">
                {activePillar.title}
              </h4>
              <p className="mt-2 text-sm font-medium text-[#1C1917]">{activePillar.summary}</p>
              <p className="mt-3 text-sm leading-relaxed text-[#57534E]">{activePillar.detail}</p>

              <dl className="mt-5 pt-4 border-t border-[#DED6C8] space-y-3 text-sm">
                <div>
                  <dt className="text-xs font-mono uppercase tracking-wider text-[#57534E]">
                    Peran Budaya
                  </dt>
                  <dd className="text-[#1C1917] mt-0.5">{activePillar.culturalRole}</dd>
                </div>
                <div>
                  <dt className="text-xs font-mono uppercase tracking-wider text-[#57534E]">
                    Contoh Penerapan
                  </dt>
                  <dd className="text-[#1C1917] mt-0.5">{activePillar.exampleMotion}</dd>
                </div>
              </dl>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
};
