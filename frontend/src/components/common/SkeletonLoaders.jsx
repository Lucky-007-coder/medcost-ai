import React from 'react';

export function TabSkeletonLoader() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-6 animate-pulse">
      <div className="space-y-3 border-b border-[#E5E7EB] dark:border-[#1F2622] pb-6">
        <div className="h-3.5 w-36 rounded-full bg-[#E5E7EB] dark:bg-[#1A241E]" />
        <div className="h-9 w-64 sm:w-80 rounded-xl bg-[#E5E7EB] dark:bg-[#1A241E]" />
        <div className="h-4 w-full max-w-xl rounded-lg bg-[#E5E7EB]/80 dark:bg-[#141B17]" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 h-72 rounded-3xl bg-white dark:bg-[#0F1412] border border-[#E5E7EB] dark:border-[#1F2622] p-6 space-y-4">
          <div className="h-5 w-44 rounded-lg bg-[#E5E7EB] dark:bg-[#1A241E]" />
          <div className="h-10 w-full rounded-xl bg-[#F4F5F0] dark:bg-[#080B09]" />
          <div className="h-10 w-full rounded-xl bg-[#F4F5F0] dark:bg-[#080B09]" />
          <div className="h-10 w-3/4 rounded-xl bg-[#F4F5F0] dark:bg-[#080B09]" />
        </div>
        <div className="lg:col-span-5 h-72 rounded-3xl bg-white dark:bg-[#0F1412] border border-[#E5E7EB] dark:border-[#1F2622] p-6 space-y-4">
          <div className="h-5 w-36 rounded-lg bg-[#E5E7EB] dark:bg-[#1A241E]" />
          <div className="h-14 w-48 rounded-2xl bg-[#E5E7EB] dark:bg-[#1A241E]" />
          <div className="h-24 w-full rounded-2xl bg-[#F4F5F0] dark:bg-[#080B09]" />
        </div>
      </div>
    </div>
  );
}

export function AnalyticsSkeleton() {
  return (
    <div className="py-12 md:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 bg-[#FBFBFA] dark:bg-[#000000] min-h-screen animate-pulse">
      <div className="space-y-3 border-b border-[#E5E7EB] dark:border-[#1F2622] pb-6">
        <div className="h-4 w-40 rounded-full bg-[#E5E7EB] dark:bg-[#1A241E]" />
        <div className="h-9 w-72 rounded-xl bg-[#E5E7EB] dark:bg-[#1A241E]" />
        <div className="h-4 w-96 max-w-full rounded-lg bg-[#E5E7EB]/80 dark:bg-[#141B17]" />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
        {[1, 2, 3, 4].map((i) => (
          <div
            key={i}
            className="h-28 rounded-2xl bg-white dark:bg-[#0F1412] border border-[#E5E7EB] dark:border-[#1F2622] p-5 space-y-3"
          >
            <div className="h-3 w-24 rounded bg-[#E5E7EB] dark:bg-[#1A241E]" />
            <div className="h-7 w-28 rounded-lg bg-[#E5E7EB] dark:bg-[#1A241E]" />
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="h-80 rounded-3xl bg-white dark:bg-[#0F1412] border border-[#E5E7EB] dark:border-[#1F2622]" />
        <div className="h-80 rounded-3xl bg-white dark:bg-[#0F1412] border border-[#E5E7EB] dark:border-[#1F2622]" />
      </div>
    </div>
  );
}
