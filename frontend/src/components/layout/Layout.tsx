import React from 'react';

interface LayoutProps {
  children: React.ReactNode;
}

export function Layout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen bg-white dark:bg-sloth-900 text-sloth-900 dark:text-sloth-100">
      {children}
    </div>
  );
}
