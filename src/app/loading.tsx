'use client';

export default function GlobalLoading() {
  return (
    <div className="fixed top-0 left-0 right-0 z-50 pointer-events-none">
      {/* High-speed top loader bar */}
      <div className="h-0.5 w-full bg-gradient-to-r from-red-600 via-rose-500 to-red-600 animate-pulse shadow-sm shadow-red-500/50" />
    </div>
  );
}
