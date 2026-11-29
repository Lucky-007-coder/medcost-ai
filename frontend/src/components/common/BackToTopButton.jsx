import React, { useState, useEffect } from 'react';
import { ArrowUp } from 'lucide-react';

export default function BackToTopButton({ activeTab }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 360);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  // Lift above the mobile floating bar when on Simulator
  const bottomOffsetClass = activeTab === 'simulator' ? 'bottom-20 lg:bottom-6' : 'bottom-6';

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Back to top"
      title="Back to top"
      className={`fixed ${bottomOffsetClass} right-5 z-40 w-10 h-10 rounded-full bg-[#1B4332] dark:bg-[#52B788] text-white dark:text-[#000000] shadow-lg border border-[#2D6A4F] dark:border-[#95D5B2] flex items-center justify-center hover:scale-105 active:scale-95 transition-all cursor-pointer`}
    >
      <ArrowUp className="w-4 h-4" />
    </button>
  );
}
