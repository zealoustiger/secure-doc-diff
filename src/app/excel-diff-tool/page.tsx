import type { Metadata } from 'next';
import DocumentDiff from '@/components/DocumentDiff';

export const metadata: Metadata = {
  title: 'Excel Diff Tool | Compare Two Spreadsheets Online Free',
  description: 'Find differences between two Excel (.xlsx) files instantly. Free online spreadsheet comparison tool. 100% private and client-side processing.',
  keywords: 'excel diff tool, compare two excel sheets online, spreadsheet difference finder, xlsx comparison free',
};

export default function ExcelDiffTool() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'Secure Excel Spreadsheet Comparator',
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Any',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
    description: 'Free online tool to compare two Excel spreadsheets and highlight cell differences securely in your browser.',
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <DocumentDiff />
    </>
  );
}
