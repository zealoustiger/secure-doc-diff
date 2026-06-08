import type { Metadata } from 'next';
import DocumentDiff from '@/components/DocumentDiff';

export const metadata: Metadata = {
  title: 'Compare Two Word Documents Online Free | SecureDocDiff',
  description: 'Instantly compare two Word (.docx) documents online and see redline differences. Free, secure, and 100% client-side. Your files never leave your browser.',
  keywords: 'compare two word documents online, word diff tool, docx comparison free, redline word documents',
};

export default function CompareWordDocuments() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'Secure Word Document Comparator',
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Any',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
    description: 'Free online tool to compare two Word documents and generate redline differences securely in your browser.',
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
