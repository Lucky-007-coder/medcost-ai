import React, { useState, useRef, useEffect } from 'react';
import { HelpCircle } from 'lucide-react';

export const CLINICAL_TOOLTIPS = {
  systolic_bp:
    'Systolic blood pressure (upper reading, mmHg) measures arterial pressure during heartbeats. Normal is <120; ≥130 indicates hypertension.',
  hba1c:
    'Glycated hemoglobin (HbA1c %) reflects 2–3 month average blood sugar. Normal <5.7%, Prediabetes 5.7–6.4%, Diabetes ≥6.5%.',
  deductible:
    'The annual out-of-pocket amount paid by the policyholder before the insurance plan begins sharing covered medical costs.',
  plan_type:
    'HMO: lower-cost in-network care with referrals; PPO: flexible out-of-network access; EPO: in-network without referrals; POS: hybrid model.',
  vif:
    'Variance Inflation Factor (VIF) measures correlation among predictors. Values below 5 confirm low multicollinearity and stable OLS weights.'
};

export default function InfoTooltip({ text, label = 'More information' }) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    const handleOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('touchstart', handleOutside);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('touchstart', handleOutside);
    };
  }, [open]);

  if (!text) return null;

  return (
    <span
      ref={containerRef}
      className="relative inline-flex items-center align-middle ml-1.5"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        type="button"
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          setOpen((prev) => !prev);
        }}
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
        aria-label={label}
        aria-expanded={open}
        className="text-[#6B7280] dark:text-[#9CA3AF] hover:text-[#1B4332] dark:hover:text-[#52B788] focus:outline-none cursor-pointer transition-colors"
      >
        <HelpCircle className="w-3.5 h-3.5" />
      </button>

      {open && (
        <span
          role="tooltip"
          className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-60 sm:w-64 p-2.5 rounded-xl bg-[#111827] dark:bg-[#0A0D0B] text-white dark:text-[#F1F5F2] border border-[#374151] dark:border-[#23583E] text-[11px] font-sans font-normal leading-relaxed shadow-xl z-50 pointer-events-none text-left"
        >
          {text}
        </span>
      )}
    </span>
  );
}
