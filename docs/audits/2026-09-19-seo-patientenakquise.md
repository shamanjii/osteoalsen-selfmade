# SEO, Tracking und Patientenakquise – 19.09.2026

Die organische Reichweite wächst stark. Der wirtschaftliche Erfolg für die Hamburger Praxis ist derzeit nicht messbar: PostHog empfängt seit Februar keine Ereignisse mehr, fast alle Google-Seitenklicks landen auf Ratgeberartikeln, und eine wichtige Standortseite ist nicht indexiert. Empfehlung: vorhandenes SEO-Fundament behalten, aber die nächsten Arbeiten auf lokale Nachfrage und nachweisbare Erstbuchungen ausrichten.

Geprüft: GSC API live, PostHog API live, öffentliche Website im Browser und per HTML-Abruf, aktueller Website-Code, Git-Historie und ergänzend die lokale Lucar-Buchungsimplementierung. Astra hat den unabhängigen Architektur-/Strategiereview übernommen. Es wurden keine Termine gebucht oder Produktivkonfigurationen geändert.

## 1. GSC-Leistung

Property: `https://www.osteoalsen.de/`, Suchtyp Web, nur finale Daten. Neuester verfügbarer finaler Tag: 16.09.2026.

| Kennzahl | 23.07.–19.08.2026 | 20.08.–16.09.2026 | Veränderung |
|---|---:|---:|---:|
| Klicks | 14.971 | 17.020 | +13,7 % |
| Impressionen | 1.067.637 | 1.106.361 | +3,6 % |
| CTR | 1,40 % | 1,54 % | +0,14 Prozentpunkte |
| Durchschnittliche Position | 7,08 | 7,10 | praktisch unverändert |

90 Tage: 48.815 Klicks (19.06.–16.09.) gegenüber 23.627 (21.03.–18.06.), +106,6 %. Das belegt Wachstum, isoliert aber weder Saisonalität noch einzelne Maßnahmen. Für den abgefragten Vorjahreszeitraum liefert die API keine Zeilen; kein belastbarer Jahresvergleich.

79,8 % der aktuellen Klicks kommen von Mobilgeräten. 15.572 Klicks entfallen auf Deutschland, aber daraus lässt sich kein Hamburg-Anteil ableiten.

### Reichweite und Praxisnachfrage auseinanderhalten

In der Seitenaggregation gehen 16.750 von 17.062 Klicks auf `/blog/…`: **98,2 %**. Alle übrigen Seiten zusammen: **312 statt 333 Klicks (−6,3 %)**. Seiten- und Propertysummen unterscheiden sich durch die Google-Aggregation; die 98,2 % beziehen sich ausdrücklich auf die Seitensumme.

| Seite/Thema | Aktuelle Klicks | Vorherige Klicks |
|---|---:|---:|
| Rücken und Verdauung / Radix mesenterii | 3.501 | 3.158 |
| Vagusnerv-Übungen | 3.048 | 2.527 |
| HWS-Blockierung | 2.123 | 1.674 |
| Trigeminus/Kopfschmerzen | 1.385 | 1.343 |
| HWS-Syndrom | 1.347 | 1.071 |
| Startseite | 112 | 109 |
| Behandlung Nackenschmerzen | 60 | 116 |
| Standort Eimsbüttel | 2 | 6 |
| Kosten Hamburg | 4 | 6 |

Das ist eine erfolgreiche Ratgeberreichweite. Wie viele Leser tatsächlich in die Praxen kommen, bleibt offen. Auch ein deutschlandweiter Ratgeber kann Hamburger Patienten bringen; ein geringer direkter Suchtraffic auf der Buchungsseite misst nicht die internen Weiterleitungen dorthin.

| Sichtbare Suchanfrage | Klicks aktuell | Impressionen | Ø Position |
|---|---:|---:|---:|
| osteopathie hamburg | 11 | 1.362 | 9,93 |
| osteopath hamburg | 1 | 428 | 11,76 |
| joshua alsen | 24 | 56 | 1,00 |
| osteopathie alsen | 9 | 20 | 1,00 |

Bei den zwei generischen Hauptbegriffen zusammen stehen aktuell 12 Klicks gegenüber 13 zuvor. Hier zeigt sich bisher kein Wachstum entsprechend dem Blog. Kleine absolute Zahlen erlauben keine belastbare Aussage über eine Trendwende. Die Suchanfragen sind durch Anonymisierung unvollständig; daraus keine exakte lokale Nachfragequote errechnen.

Die Nackenschmerz-Behandlungsseite fällt von 116 auf 60 Klicks und von Ø Position 7,46 auf 13,85. Als konkreten Diagnosefall Query-/Seitenmix und Änderungshistorie prüfen. Eine Ursache oder Kannibalisierung ist damit noch nicht bewiesen.

## 2. PostHog ist installiert, aber die Messung läuft nicht

Das PostHog-Projekt 93989 stimmt mit dem lokal konfigurierten öffentlichen Projektschlüssel überein. Aggregierte Abfragen aller dort verfügbaren Events zeigen:

- Letzter Pageview und letztes Ereignis insgesamt: **24.02.2026, 12:18 UTC**.
- Seit 19.06.2026: keine Ereignisse.
- Letzte Buchungs-Interaktionssignale im Januar; weder `booking_completed` noch `funnel_booking_completed` in den verfügbaren Eventtypen.
- Historische Daten enthalten auch localhost-Aufrufe. Bei einer späteren Auswertung Produktionshost und interne Tests getrennt behandeln.

Das bedeutet **keine gemessenen Buchungsabschlüsse**, nicht „keine Buchungen“.

Der aktuelle Root-Layout-Code bindet `Analytics` / `PostHogProvider` nicht ein. `TrackableLink` ist explizit ohne Tracking implementiert. Git-Commit `188de51` vom 21.01.2026 entfernte Analytics wegen Hydration-Fehlern und leerer Seiten. Vereinzelte spätere Ereignisse belegen keinen danach zuverlässig laufenden Betrieb.

Live-Browserprüfung auf `/terminbuchung/`: keine PostHog-/GTM-/GA-Netzwerkrequests und kein `dataLayer` im Elternfenster. Der Lucar-Kalender lädt und zeigt beide Standorte. Geprüft wurde der Einstieg, kein vollständiger Buchungsvorgang und keine reale Terminverfügbarkeit.

### Bestehende Lucar-Schnittstelle nutzen

Die Website hört bereits auf `lucar:booking_completed` und erzeugt daraus `booking_completed`. Das separat definierte Funnel-Ende heißt jedoch `funnel_booking_completed`; dieser Pfad wird vom Iframe-Abschluss nicht aufgerufen. Das Messkonzept muss einen eindeutigen Abschlussnamen festlegen.

Im lokal vorhandenen Lucar-Code existieren bereits `lucar:slot_selected`, `lucar:form_started`, `lucar:booking_failed` und `lucar:booking_completed`. Die Website verarbeitet die ersten drei nicht. Der Abschluss sendet `serviceName`, während der Website-Handler `service` erwartet. Der Iframe-Link enthält nur `embed=true`; UTM-/Ref-Parameter werden nicht weitergegeben, obwohl Lucar sie verarbeiten kann. Die genaue produktive Sender-Version und erfolgreiche Zustellung müssen bei der Implementierung kontrolliert werden.

Empfohlenes Messmodell:

| Stufe | Was sie beantwortet |
|---|---|
| Einstieg mit Landingpage und Quelle | Welche Seiten/Kanäle erreichen Interessenten? |
| Buchungs-CTA mit Platzierung | Welche Angebote führen zum Kalender? |
| Kalender geladen / Fehler | Funktioniert der Einstieg technisch? |
| Termin ausgewählt | Finden Interessenten einen passenden Termin? |
| Formular begonnen | Wo beginnen sie die eigentliche Buchung? |
| Buchung serverseitig bestätigt | Wie viele echte Abschlüsse entstehen? |
| Aggregierter Praxisabgleich | Wie viele Erstpatienten erscheinen tatsächlich? |

Abschlüsse deduplizieren; Telefon-/E-Mail-Klicks als Kontaktabsicht zählen, nicht als Termin. Erst-/Folgetermine und Standort getrennt auswerten, soweit das Buchungssystem verlässliche Angaben liefert. Abgesagte und wahrgenommene Termine aus dem Praxisbetrieb unterscheiden. Für die tatsächlich wahrgenommenen Ersttermine ist ein aggregierter betrieblicher Abgleich geeigneter als zusätzliche Patientendaten in PostHog.

Die Website braucht eine stabile Initialisierung und einen überprüften Datenschutz-/Einwilligungsablauf. Im aktuellen Code sind kein Consent-Mechanismus und keine passende PostHog-Erklärung erkennbar; die alte Konfiguration enthält Autocapture und Session-Recording-Einstellungen. Keine Namen, E-Mail-Adressen, Beschwerden, Freitexte oder Storno-Token in Analytics übernehmen. Eine ungeprüfte Wiederherstellung der alten Einbindung wäre wegen der bekannten Darstellungsfehler keine gute Reparatur.

Ein minimales Dashboard sollte bestätigte Erstbuchungen pro Woche, Quelle/Einstiegsseite, Standort und die Abbrüche im Kalender zeigen. Kleine Stichproben über 28 Tage betrachten. Eine automatische Warnung bei ausbleibenden Analytics-Ereignissen verhindert einen weiteren monatelangen Blindflug. Für Einwilligungsverweigerung, Blocker und Direktbuchungen bleibt die Browsermessung unvollständig; mit aggregierten Buchungszahlen abgleichen.

## 3. Konkrete SEO-Lücken

### Rotherbaum bewusst nicht indexiert

Die URL-Inspection-API meldet am 19.09. für `/osteopathie-rotherbaum/`: **Discovered – currently not indexed**. Laut Praxisinhaber ist dies eine bewusste Entscheidung wegen vorheriger Kannibalisierung. Dieser Audit empfiehlt deshalb keine erneute Indexierung.

Die Seite bleibt außerhalb der aktuellen Maßnahmen. Bei einer späteren Neubewertung zuerst die konkurrierenden Query×Page-Daten und die beabsichtigte Rolle gegenüber der Startseite klären.

### Fehlerhafte Canonicals auf Buchung und Blogübersicht

Live-HTML bestätigt auf `/terminbuchung/` und `/blog/` den Canonical `https://www.osteoalsen.de/`. Ursache ist die Vererbung aus dem Root-Layout ohne seitenbezogene Überschreibung.

**Google indexiert beide derzeit trotzdem unter der jeweiligen eigenen URL.** Die URL Inspection zeigt `PASS`, Selbst-Canonical von Google und widersprechenden User-Canonical zur Startseite. Das ist ein zu behebender Fehler, aber kein nachgewiesener aktueller Deindexierungsschaden.

### Weitere Bereinigungen

- Zwei selbstkanonische Rückenschmerz-Landingpages (`/behandlungen/rueckenschmerzen/` und `/rueckenschmerzen-osteopathie-hamburg/`) überschneiden sich in ihrer Absicht. Query×Page untersuchen, bevor zusammengeführt oder umgeleitet wird.
- Sitemap-Code vergibt aktuelle Build-Zeit als `lastModified`, statt tatsächlicher inhaltlicher Änderung. Verlässliche Änderungsdaten verwenden oder weglassen. Google verlangt zutreffende `lastmod`-Angaben: [Google-Dokumentation](https://developers.google.com/search/blog/2023/06/sitemaps-lastmod-ping).
- Rotherbaum-Koordinaten unterscheiden sich zwischen Root-Schema und Standort-Schema. Praxisdaten zentral pflegen und mit dem realen Standort abgleichen.
- Statische Bewertungen und Verfügbarkeitsversprechen mit dem aktuellen Praxisbetrieb abgleichen. Kein aktueller GBP-Bewertungsstand wurde in diesem Audit abgerufen.

## 4. Kurskorrektur für Patientenakquise

Vorhanden und sinnvoll sind Standortseiten, Behandlungsschwerpunkte, Kosteninformationen, Qualifikationen, Blog-CTAs und interne Behandlungslinks. Diese Brücken fehlen nicht grundsätzlich. Ihre Wirkung ist ungemessen.

**Woche 1: Messung und lokale technische Lücken.** Kleine stabile Analytics-Einbindung entwickeln, Abschlussereignis vereinheitlichen, vorhandene Lucar-Signale anschließen, Quellen sauber erhalten, Datenschutzdarstellung abstimmen. Browserprüfung auf Mobilgeräten und kontrollierte Abschlussprüfung in geeigneter Testumgebung. Die zwei Canonicals bearbeiten; Rotherbaum bleibt entsprechend der bewussten Kannibalisierungsentscheidung ausgenommen. Nicht durch weitere Blogproduktion verdrängen lassen.

**Woche 2: Lokale Nachfrage und Buchungsentscheidung.** Die vorhandenen Google-Unternehmensprofile der echten Standorte prüfen: Website-/Buchungslinks, Sprechzeiten, Leistungen, Fotos, Bewertungen und aktuelle Verfügbarkeit. Website- und direkte Buchungslinks je Standort mit klaren Quellenparametern versehen. Direktbuchungen aus Maps umgehen möglicherweise die Website. GBP-Leistungsdaten wurden hier nicht abgerufen; aus GSC kann man diesen Kanal nicht vollständig beurteilen. Google nennt Relevanz, Entfernung und Bekanntheit als lokale Hauptfaktoren: [Google-Unternehmensprofil-Hilfe](https://support.google.com/business/answer/7091?hl=de).

**Woche 2–4: Vorhandene Reichweite besser nutzen.** Auf den fünf stärksten Artikeln die vorhandenen CTAs auf lokale Klarheit, beide Standorte, Kosten, Dauer und passende Behandlungsseite prüfen und messen. Diese fünf Artikel haben zusammen 11.404 Seitenklicks. Keine prozentuale Buchungsprognose daraus ableiten: geografische Passung und Ausgangsconversion fehlen. Preis/Dauer früh auf wichtigen Einstiegsseiten verständlich nennen; pauschale 24–48h-Zusagen mit realer Verfügbarkeit abgleichen.

**Nach vier Wochen belastbarer Messung:** Seiten nach bestätigten Buchungen und qualifizierten Kalenderinteraktionen priorisieren. Neue Inhalte nur dort ergänzen, wo lokale Nachfrage oder konkrete Buchungsfragen eine Lücke zeigen. Ratgeber mit vorhandenem Sucherfolg erhalten und medizinische Aussagen samt Quellen aktuell halten.

Die zentrale Zielgröße sollte **wahrgenommene Ersttermine pro Standort** sein. Dafür sind bestätigte Erstbuchungen, freie Kapazität und Absagen notwendige Zwischengrößen. Aktuelle Neupatientenzahlen, Auslastung und GBP-Kanalwirkung sind in den abgefragten Daten nicht vorhanden; ein Umsatz- oder Auslastungsurteil wäre daher nicht belegt.

## Daten und Nachprüfbarkeit

Aggregierte API-Belege: [2026-09-19-gsc-posthog-evidence.json](./2026-09-19-gsc-posthog-evidence.json).

Relevante Website-Dateien: `src/app/layout.tsx`, `src/components/Analytics.tsx`, `src/components/PostHogProvider.tsx`, `src/components/TrackableLink.tsx`, `src/lib/posthog.ts`, `src/lib/analytics-events.ts`, `src/app/terminbuchung/components/BookingIframe.tsx`, `src/lib/sitemap.ts`.

Methodische Grenzen: GSC-Klicks sind keine Besucher oder Buchungen; Suchanfragen sind teilweise anonymisiert; Property- und Seitenaggregation unterscheiden sich. Query-Auswertung ist keine personenbezogene Attribution. [Google zu Datenfiltern und Grenzen](https://developers.google.com/search/blog/2022/10/performance-data-deep-dive). PostHog-Abfragen beziehen sich auf alle im passenden Projekt noch vorhandenen Ereignisse; historische Aufbewahrung außerhalb dieses Bestands wurde nicht geprüft.
