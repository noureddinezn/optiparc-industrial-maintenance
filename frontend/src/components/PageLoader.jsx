import React from 'react';

function PageLoader() {
  return (
    <div className="min-h-screen bg-slate-50 flex animate-pulse">
      {/* Sidebar skeleton */}
      <div className="hidden lg:flex lg:flex-col lg:w-64 bg-white border-r border-slate-200 p-5 space-y-6">
        {/* Logo placeholder */}
        <div className="h-10 w-28 bg-slate-200 rounded-lg" />

        {/* Nav items */}
        <div className="space-y-3 pt-4">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="flex items-center gap-3">
              <div className="h-5 w-5 bg-slate-200 rounded" />
              <div
                className="h-4 bg-slate-200 rounded"
                style={{ width: `${60 + Math.random() * 40}%` }}
              />
            </div>
          ))}
        </div>

        {/* Bottom avatar */}
        <div className="mt-auto flex items-center gap-3 pt-6 border-t border-slate-100">
          <div className="h-9 w-9 bg-slate-200 rounded-full shrink-0" />
          <div className="space-y-1.5 flex-1">
            <div className="h-3 w-24 bg-slate-200 rounded" />
            <div className="h-2.5 w-16 bg-slate-200 rounded" />
          </div>
        </div>
      </div>

      {/* Main content area */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top bar skeleton */}
        <div className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6">
          <div className="h-5 w-40 bg-slate-200 rounded" />
          <div className="flex items-center gap-4">
            <div className="h-8 w-8 bg-slate-200 rounded-full" />
            <div className="h-8 w-8 bg-slate-200 rounded-full" />
          </div>
        </div>

        {/* Page content skeleton */}
        <div className="flex-1 p-6 space-y-6 overflow-auto">
          {/* Page title + action row */}
          <div className="flex items-center justify-between">
            <div className="space-y-1.5">
              <div className="h-6 w-48 bg-slate-200 rounded" />
              <div className="h-3.5 w-72 bg-slate-200/70 rounded" />
            </div>
            <div className="h-9 w-28 bg-slate-200 rounded-lg" />
          </div>

          {/* Stat cards row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[...Array(4)].map((_, i) => (
              <div
                key={i}
                className="bg-white rounded-xl border border-slate-200 p-5 space-y-3"
              >
                <div className="flex items-center justify-between">
                  <div className="h-4 w-20 bg-slate-200 rounded" />
                  <div className="h-8 w-8 bg-slate-100 rounded-lg" />
                </div>
                <div className="h-7 w-16 bg-slate-200 rounded" />
                <div className="h-2.5 w-24 bg-slate-100 rounded" />
              </div>
            ))}
          </div>

          {/* Table skeleton */}
          <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
            {/* Table header */}
            <div className="grid grid-cols-5 gap-4 px-5 py-3.5 border-b border-slate-100">
              {[...Array(5)].map((_, i) => (
                <div
                  key={i}
                  className="h-3.5 bg-slate-200 rounded"
                  style={{ width: `${50 + Math.random() * 50}%` }}
                />
              ))}
            </div>

            {/* Table rows */}
            {[...Array(5)].map((_, row) => (
              <div
                key={row}
                className="grid grid-cols-5 gap-4 px-5 py-4 border-b border-slate-50 last:border-b-0"
              >
                {[...Array(5)].map((_, col) => (
                  <div
                    key={col}
                    className="h-3.5 bg-slate-100 rounded"
                    style={{ width: `${40 + Math.random() * 60}%` }}
                  />
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default PageLoader;
