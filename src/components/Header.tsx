import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

interface HeaderProps {
  onStartLearning: () => void;
}

const NAV_LINKS = [
  { href: '#hakikat', label: 'Hakikat' },
  { href: '#sejarah', label: 'Sejarah' },
  { href: '#fakta-unik', label: 'Fakta Unik' },
  { href: '#panduan-penari', label: 'Panduan Penari' },
  { href: '#uji-wawasan', label: 'Uji Wawasan' },
];

export const Header: React.FC<HeaderProps> = ({ onStartLearning }) => {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(Math.max(scrollTop / docHeight, 0), 1) : 0;
      setScrollProgress(progress);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className="sticky top-0 z-40 bg-[#FAF7F2]/95 backdrop-blur-sm border-b border-[#DED6C8]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        <a
          href="#beranda"
          className="font-serif text-xl sm:text-2xl font-semibold tracking-tight text-[#1C1917] whitespace-nowrap shrink-0"
        >
          Wiraga Nusantara
        </a>

        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-[#57534E]" aria-label="Navigasi Utama">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="py-1 border-b border-transparent hover:border-[#7C3F12] hover:text-[#1C1917] transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onStartLearning}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs font-medium text-[#FAF7F2] bg-[#7C3F12] hover:bg-[#63310D] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
          >
            Mulai Belajar
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-md border border-[#DED6C8] text-[#1C1917] hover:bg-[#EFECE6] transition-colors cursor-pointer"
            aria-label={mobileMenuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden bg-[#FAF7F2] border-t border-[#DED6C8] px-4 py-4">
          <nav className="flex flex-col gap-2" aria-label="Navigasi Seluler">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2.5 text-sm font-medium text-[#1C1917] rounded-md hover:bg-[#EFECE6] transition-colors"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onStartLearning();
              }}
              className="mt-2 w-full px-4 py-2.5 text-sm font-medium text-[#FAF7F2] bg-[#7C3F12] hover:bg-[#63310D] rounded-md transition-colors cursor-pointer"
            >
              Mulai Belajar
            </button>
          </nav>
        </div>
      )}

      <div className="h-[2px] w-full bg-[#EFECE6] overflow-hidden" aria-hidden="true">
        <div
          className="h-full bg-[#7C3F12] origin-left transition-transform duration-100 ease-out"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />
      </div>
    </header>
  );
};
