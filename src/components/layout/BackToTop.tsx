'use client';

import React, { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';

export const BackToTop: React.FC = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 560);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  return (
    <a
      href="#home"
      aria-label="Return to top of page"
      className="fixed right-6 bottom-6 z-40 inline-flex items-center gap-2 rounded-full border border-[#302A30] bg-[#1C1A1E] px-3.5 py-2.5 text-xs font-medium text-[#F4F0EB] transition-colors hover:border-[#E14B73] hover:text-[#E14B73] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E14B73]"
    >
      <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
      <span className="hidden sm:inline">Top</span>
    </a>
  );
};
