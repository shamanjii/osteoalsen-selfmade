import { Metadata } from 'next';
import TerminbuchungPage from './components/TerminbuchungPage';

export const metadata: Metadata = {
  title: 'Termin buchen - Osteopathie Hamburg | Joshua Alsen',
  description: 'Termin buchen ✓ VFO-zertifizierter Osteopath ✓ Termine oft binnen 48h ✓ 2 Standorte: Rotherbaum & Eimsbüttel ✓ 45-60 Min. Behandlung ✓ Kassenzuschuss möglich ⭐ Jetzt online buchen!',
  keywords: 'Osteopathie Termin Hamburg, Osteopath Terminbuchung, Joshua Alsen Termin, Osteopathie Hamburg buchen, Heilpraktiker Termin, Rotherbaum, Eimsbüttel',
  authors: [{ name: 'Joshua Alsen' }],
  alternates: { canonical: '/terminbuchung/' },
  openGraph: {
    title: 'Termin buchen - Osteopathie Hamburg | Joshua Alsen',
    description: 'Termin buchen ✓ VFO-zertifizierter Osteopath ✓ Termine oft binnen 48h ✓ 2 Standorte: Rotherbaum & Eimsbüttel ✓ 45-60 Min. Behandlung ✓ Kassenzuschuss möglich ⭐ Jetzt online buchen!',
    type: 'website',
    locale: 'de_DE',
  },
};

// Strukturierte Daten für lokales SEO
const structuredData = {
  "@context": "https://schema.org",
  "@type": "MedicalBusiness",
  "name": "Osteopathie Alsen – Heilpraxis für Osteopathie Hamburg",
  "description": "Heilpraxis für Osteopathie in Hamburg mit zwei Standorten in Rotherbaum und Eimsbüttel",
  "url": "https://www.osteoalsen.de",
  "telephone": "+49176-4399-0001",
  "email": "joshua@alsen.info",
  "founder": {
    "@type": "Person",
    "name": "Joshua Alsen",
    "jobTitle": "Heilpraktiker und Osteopath"
  },
  "address": [
    {
      "@type": "PostalAddress",
      "streetAddress": "Rappstraße 7",
      "addressLocality": "Hamburg",
      "addressRegion": "Hamburg",
      "postalCode": "20146",
      "addressCountry": "DE"
    },
    {
      "@type": "PostalAddress",
      "streetAddress": "Stresemannallee 118",
      "addressLocality": "Hamburg",
      "addressRegion": "Hamburg",
      "postalCode": "22529",
      "addressCountry": "DE"
    }
  ],
  "openingHours": [
    "Mo 09:00-15:00",
    "Tu 09:00-15:00",
    "We 09:00-18:00",
    "Th 09:00-18:00",
    "Fr 09:00-14:00"
  ],
  "serviceType": "Osteopathie",
  "areaServed": {
    "@type": "City",
    "name": "Hamburg"
  }
};

export default function Page() {
  return (
    <>
      {/* Strukturierte Daten */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      <TerminbuchungPage />
    </>
  );
}