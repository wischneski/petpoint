import type { ReactNode } from 'react';
import Footer from '@/components/Footer';

export default function InternalPagesLayout({ children }: { children: ReactNode }) {
  return (
    <>
      {children}
      <Footer />
    </>
  );
}
