import React from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { SectionDefinition } from './components/SectionDefinition';
import { SectionHistory } from './components/SectionHistory';
import { SectionUniqueFacts } from './components/SectionUniqueFacts';
import { SectionDancerTips } from './components/SectionDancerTips';
import { SectionQuiz } from './components/SectionQuiz';

export default function App() {
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF7F2] text-[#1C1917]">
      <Header onStartLearning={() => scrollToSection('hakikat')} />

      <main className="flex-1">
        <HeroSection
          onExploreDefinitions={() => scrollToSection('hakikat')}
          onJumpToTips={() => scrollToSection('panduan-penari')}
        />
        <SectionDefinition />
        <SectionHistory />
        <SectionUniqueFacts />
        <SectionDancerTips />
        <SectionQuiz />
      </main>

      <footer className="bg-[#EFECE6] border-t border-[#DED6C8] py-10">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <p className="font-serif text-xl font-semibold text-[#1C1917]">
              Wiraga Nusantara
            </p>
            <p className="text-xs text-[#57534E] mt-1">
              Monograf Edukatif Seni Tari Tradisional Indonesia · Warisan Budaya untuk Generasi Mendatang
            </p>
          </div>

          <nav className="flex flex-wrap items-center gap-5 text-xs font-medium text-[#57534E]" aria-label="Navigasi Footer">
            <a href="#hakikat" className="hover:text-[#1C1917] transition-colors">
              Hakikat
            </a>
            <a href="#sejarah" className="hover:text-[#1C1917] transition-colors">
              Sejarah
            </a>
            <a href="#fakta-unik" className="hover:text-[#1C1917] transition-colors">
              Fakta Unik
            </a>
            <a href="#panduan-penari" className="hover:text-[#1C1917] transition-colors">
              Panduan Penari
            </a>
            <a href="#uji-wawasan" className="hover:text-[#1C1917] transition-colors">
              Uji Wawasan
            </a>
          </nav>
        </div>
      </footer>
    </div>
  );
}
