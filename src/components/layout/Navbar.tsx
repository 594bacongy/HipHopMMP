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
  { id: 'about', href: '#about', label: 'About', observeIds: ['about', 'themes'] },
  { id: 'music', href: '#music', label: 'Music', observeIds: ['music'] },
  { id: 'media', href: '#media', label: 'Visuals', observeIds: ['media'] },
  { id: 'interviews', href: '#interviews', label: 'Interviews', observeIds: ['interviews'] },
  {
    id: 'education',
    href: '#education',
    label: 'Education',
    observeIds: ['education', 'pedagogy', 'elements', 'global', 'classroom'],
  },
  {
    id: 'synthesis',
    href: '#synthesis',
    label: 'Synthesis',
    observeIds: ['synthesis', 'sources', 'team'],
  },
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
      className={`sticky top-0 z-50 border-b transition-colors duration-200 ${
        scrolled
          ? 'border-[#302A30] bg-[#101012]/95 backdrop-blur-sm'
          : 'border-[#302A30]/60 bg-[#101012]'
      }`}
    >
      {/* Accessible skip-to-content link */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-4 focus:z-[60] focus:rounded-sm focus:bg-[#9B123D] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-[#F4F0EB] focus:outline-2 focus:outline-offset-2 focus:outline-[#E14B73]"
      >
        Skip to main content
      </a>

      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Wordmark (acts as Home button) */}
        <a
          href="#home"
          onClick={() => setMenuOpen(false)}
          className="font-display -ml-1 rounded-sm px-1 text-lg font-bold tracking-tight text-[#F4F0EB] transition-colors hover:text-[#E14B73] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E14B73] sm:text-xl"
        >
          Cultural Hip Hop
        </a>

        {/* Desktop navigation */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-6 md:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                aria-current={isActive ? 'location' : undefined}
                className={`relative rounded-sm py-2 text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E14B73] ${
                  isActive
                    ? 'text-[#F4F0EB]'
                    : 'text-[#B8B2B7] hover:text-[#F4F0EB]'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute right-0 -bottom-[1px] left-0 h-[2px] transition-opacity duration-200 ${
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
          className="inline-flex items-center justify-center rounded p-2.5 text-[#F4F0EB] transition-colors hover:text-[#E14B73] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E14B73] md:hidden"
        >
          {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile navigation drawer */}
      {menuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="border-t border-[#302A30] bg-[#1C1A1E] px-4 py-6 md:hidden"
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
                  className={`font-display block border-l-2 px-3 py-3 text-lg font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E14B73] ${
                    isActive
                      ? 'border-[#E14B73] bg-[#101012]/50 text-[#F4F0EB]'
                      : 'border-transparent text-[#B8B2B7] hover:border-[#9B123D] hover:text-[#F4F0EB]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <div className="mt-4 flex flex-wrap gap-4 border-t border-[#302A30] pt-4 text-xs text-[#B8B2B7]">
              <a
                href="#global"
                onClick={() => setMenuOpen(false)}
                className="hover:text-[#E14B73]"
              >
                Global Hip-Hop
              </a>
              <a
                href="#classroom"
                onClick={() => setMenuOpen(false)}
                className="hover:text-[#E14B73]"
              >
                Classroom Guide
              </a>
              <a
                href="#sources"
                onClick={() => setMenuOpen(false)}
                className="hover:text-[#E14B73]"
              >
                Sources & AI Attribution
              </a>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
};
