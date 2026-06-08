import type { Metadata } from 'next';
import DocumentDiff from '@/components/DocumentDiff';

export const metadata: Metadata = {
  title: 'Free Redline Generator | Document Comparison & Track Changes',
  description: 'Generate redline documents online for free. Compare contracts, agreements, and text files securely. No account or upload required.',
  keywords: 'redline generator, free redline document comparison, track changes online, legal document diff',
};

export default function RedlineGenerator() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'Secure Redline Document Generator',
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Any',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
    description: 'Free online redline generator to compare legal documents, contracts, and text files with additions and deletions highlighted.',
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
