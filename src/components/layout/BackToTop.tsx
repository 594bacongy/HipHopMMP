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
      className="fixed bottom-6 right-6 z-40 inline-flex items-center gap-2 px-3.5 py-2.5 bg-[#1C1A1E] border border-[#302A30] hover:border-[#E14B73] text-[#F4F0EB] hover:text-[#E14B73] text-xs font-medium rounded-full transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E14B73]"
    >
      <ArrowUp className="w-3.5 h-3.5" />
      <span className="hidden sm:inline">Top</span>
    </a>
  );
};
