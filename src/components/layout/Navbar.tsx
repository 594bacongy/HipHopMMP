'use client';

import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

interface NavItem {
  id: string;
  href: string;
  label: string;
  observeIds: string[];
}

const NAV_ITEMS: NavItem[] = [
  { id: 'about', href: '#about', label: 'About', observeIds: ['about'] },
  { id: 'music', href: '#music', label: 'Music', observeIds: ['music'] },
  { id: 'media', href: '#media', label: 'Visuals', observeIds: ['media'] },
  { id: 'interviews', href: '#interviews', label: 'Interviews', observeIds: ['interviews'] },
  { id: 'education', href: '#education', label: 'Education', observeIds: ['education', 'synthesis'] },
];

export const Navbar: React.FC = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>('');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 16);
      if (window.scrollY < 160) {
        setActiveId('');
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_ITEMS.flatMap((item) =>
      item.observeIds
        .map((id) => document.getElementById(id))
        .filter((el): el is HTMLElement => Boolean(el))
    );

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          const targetId = visible[0].target.id;
          const matched = NAV_ITEMS.find((item) => item.observeIds.includes(targetId));
          if (matched) {
            setActiveId(matched.id);
          }
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.05, 0.2, 0.5],
      }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && menuOpen) {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  return (
    <header
      className={`sticky top-0 z-50 transition-colors duration-200 border-b ${
        scrolled
          ? 'bg-[#101012]/95 border-[#302A30] backdrop-blur-sm'
          : 'bg-[#101012] border-[#302A30]/60'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Wordmark (acts as Home button) */}
        <a
          href="#home"
          onClick={() => setMenuOpen(false)}
          className="font-display text-lg sm:text-xl font-bold tracking-tight text-[#F4F0EB] hover:text-[#E14B73] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E14B73] rounded-sm px-1 -ml-1"
        >
          Cultural Hip Hop
        </a>

        {/* Desktop navigation */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                aria-current={isActive ? 'location' : undefined}
                className={`relative py-2 text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E14B73] rounded-sm ${
                  isActive
                    ? 'text-[#F4F0EB]'
                    : 'text-[#B8B2B7] hover:text-[#F4F0EB]'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 -bottom-[1px] h-[2px] transition-opacity duration-200 ${
                    isActive ? 'bg-[#E14B73] opacity-100' : 'bg-[#9B123D] opacity-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="md:hidden inline-flex items-center justify-center p-2.5 text-[#F4F0EB] hover:text-[#E14B73] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E14B73] rounded"
        >
          {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile navigation drawer */}
      {menuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="md:hidden border-t border-[#302A30] bg-[#1C1A1E] px-4 py-6"
        >
          <div className="flex flex-col space-y-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  aria-current={isActive ? 'location' : undefined}
                  className={`block py-3.5 px-3 text-lg font-display font-medium border-l-2 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E14B73] ${
                    isActive
                      ? 'border-[#E14B73] text-[#F4F0EB] bg-[#101012]/50'
                      : 'border-transparent text-[#B8B2B7] hover:text-[#F4F0EB] hover:border-[#9B123D]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
};
