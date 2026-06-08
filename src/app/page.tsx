import type { Metadata } from 'next';
import DocumentDiff from '@/components/DocumentDiff';

export const metadata: Metadata = {
  title: 'SecureDocDiff | Free Online Document Comparison & Redline Tool',
  description: 'Compare two Word (.docx), Excel (.xlsx), or text documents online instantly. 100% free and private: all processing happens in your browser. No uploads, no servers.',
  keywords: 'compare word documents online, excel diff tool, redline generator, document comparison free, secure doc diff',
};

export default function Home() {
  return <DocumentDiff />;
}
