'use client';

import { useState } from 'react';

interface MapEmbedProps {
  src: string;
  title: string;
  address: string;
}

// Google Maps wird erst nach Klick geladen: Vorher geht keine Anfrage an Google.
export default function MapEmbed({ src, title, address }: MapEmbedProps) {
  const [loaded, setLoaded] = useState(false);

  if (loaded) {
    return (
      <iframe
        src={src}
        className="block h-full w-full"
        style={{ border: 0 }}
        allowFullScreen
        referrerPolicy="no-referrer-when-downgrade"
        title={title}
      ></iframe>
    );
  }

  const routeUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;

  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-slate-100 p-6 text-center">
      <p className="font-medium text-slate-900">{address}</p>
      <p className="max-w-sm text-sm text-slate-600">
        Beim Laden der Karte werden Daten, u. a. Ihre IP-Adresse, an Google übertragen.{' '}
        <a href="/datenschutz/#google-maps" className="underline">Mehr erfahren</a>
      </p>
      <button
        type="button"
        onClick={() => setLoaded(true)}
        className="rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-medium text-white hover:bg-slate-700"
      >
        Karte laden
      </button>
      <a
        href={routeUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="text-sm text-slate-700 underline hover:text-slate-900"
      >
        In Google Maps öffnen
      </a>
    </div>
  );
}
