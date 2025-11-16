'use client';

import React from 'react';

export default function ContentLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-[calc(100vh-80px)]">
      {/* Main Content */}
      <div className="w-full p-4 overflow-y-auto">{children}</div>
    </div>
  );
}
