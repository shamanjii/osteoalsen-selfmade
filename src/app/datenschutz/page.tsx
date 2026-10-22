import Link from "next/link";
import type { ReactNode } from "react";

export const metadata = {
  title: "Datenschutzerklärung - Osteopathie Hamburg | Joshua Alsen",
  description:
    "Informationen zur Datenverarbeitung gemäß DSGVO von Osteopathie Alsen – Heilpraxis für Osteopathie Hamburg",
  robots: "noindex, nofollow",
};

function Section({ id, title, children }: { id?: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="bg-white border border-slate-200 rounded-lg p-6 mb-8 scroll-mt-24">
      <h2 className="text-2xl font-semibold text-slate-900 mb-6 pb-3 border-b-2 border-slate-200 font-epilogue">
        {title}
      </h2>
      <div className="space-y-4 text-slate-700 leading-relaxed">{children}</div>
    </section>
  );
}

function H3({ children }: { children: ReactNode }) {
  return <h3 className="text-xl font-semibold text-slate-900 pt-2 font-epilogue">{children}</h3>;
}

function List({ children }: { children: ReactNode }) {
  return <ul className="list-disc list-inside space-y-2 ml-4">{children}</ul>;
}

function ExternalLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="text-slate-900 underline hover:text-slate-600">
      {children}
    </a>
  );
}

const rights: [string, string][] = [
  ["Auskunft (Art. 15 DSGVO)", "über die von uns verarbeiteten personenbezogenen Daten"],
  ["Berichtigung (Art. 16 DSGVO)", "unrichtiger oder unvollständiger Daten"],
  ["Löschung (Art. 17 DSGVO)", "Ihrer Daten, soweit keine gesetzliche Aufbewahrungspflicht entgegensteht"],
  ["Einschränkung der Verarbeitung (Art. 18 DSGVO)", "zum Beispiel, solange die Richtigkeit Ihrer Daten geprüft wird"],
  ["Datenübertragbarkeit (Art. 20 DSGVO)", "in einem strukturierten, gängigen und maschinenlesbaren Format"],
  ["Widerruf einer Einwilligung (Art. 7 Abs. 3 DSGVO)", "jederzeit mit Wirkung für die Zukunft"],
];

export default function DatenschutzPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header with Back Link */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-slate-900 shadow-md">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex justify-between items-center">
          <Link
            href="/"
            className="text-white hover:text-slate-200 transition-colors font-epilogue font-medium"
          >
            ← Zurück zur Startseite
          </Link>
        </nav>
      </header>

      {/* Main Content */}
      <main className="pt-24 pb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          {/* Page Header */}
          <section className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4 font-epilogue">
              Datenschutzerklärung
            </h1>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Informationen zur Verarbeitung Ihrer personenbezogenen Daten
              gemäß Datenschutz-Grundverordnung (DSGVO)
            </p>
          </section>

          {/* Contact Info */}
          <div className="bg-slate-50 border-l-4 border-slate-900 p-6 rounded-lg mb-8">
            <h2 className="text-xl font-semibold text-slate-900 mb-4 font-epilogue">
              Verantwortlicher für die Datenverarbeitung
            </h2>
            <div className="space-y-2 text-slate-700">
              <p>
                <strong>Osteopathie Alsen – Heilpraxis für Osteopathie Hamburg</strong>
              </p>
              <p>Rappstraße 7, 20146 Hamburg</p>
              <p>Stresemannallee 118, 22529 Hamburg</p>
              <p>
                Telefon:{" "}
                <a
                  href="tel:+4917643990001"
                  className="text-slate-900 hover:underline font-medium"
                >
                  0176 4399 0001
                </a>
              </p>
              <p>
                E-Mail:{" "}
                <a
                  href="mailto:joshua@alsen.info"
                  className="text-slate-900 hover:underline font-medium"
                >
                  joshua@alsen.info
                </a>
              </p>
            </div>
          </div>

          <Section title="1. Hosting und Server-Logfiles">
            <p>
              Diese Website wird bei GitHub Pages gehostet, einem Dienst der
              GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA
              94107, USA. Beim Aufruf der Website verarbeitet GitHub
              automatisch folgende Daten, um die Seiten auszuliefern und
              gegen Missbrauch abzusichern:
            </p>
            <List>
              <li>IP-Adresse des anfragenden Geräts</li>
              <li>Datum und Uhrzeit des Zugriffs</li>
              <li>Name und URL der abgerufenen Datei</li>
              <li>Website, von der aus der Zugriff erfolgt (Referrer-URL)</li>
              <li>verwendeter Browser und Betriebssystem</li>
            </List>
            <p>
              Rechtsgrundlage ist unser berechtigtes Interesse an einer
              sicheren und zuverlässigen Bereitstellung der Website (Art. 6
              Abs. 1 lit. f DSGVO). Wir selbst haben keinen Zugriff auf diese
              Logfiles; ihre Speicherdauer richtet sich nach den
              Bestimmungen von GitHub. Die Übermittlung in die USA erfolgt
              auf Grundlage des EU-US Data Privacy Framework, unter dem
              GitHub zertifiziert ist, sowie ergänzend der
              EU-Standardvertragsklauseln. Weitere Informationen:{" "}
              <ExternalLink href="https://docs.github.com/de/site-policy/privacy-policies/github-general-privacy-statement">
                Datenschutzerklärung von GitHub
              </ExternalLink>
              .
            </p>
            <p>
              Schriftarten sind lokal in die Website eingebunden. Beim
              Seitenaufruf wird dafür keine Verbindung zu Google oder anderen
              Schriftanbietern aufgebaut.
            </p>
          </Section>

          <Section title="2. Kontakt per E-Mail oder Telefon">
            <p>
              Wenn Sie uns per E-Mail oder Telefon kontaktieren, verarbeiten
              wir Ihre Angaben (etwa Name, Kontaktdaten und Inhalt Ihrer
              Nachricht), um Ihre Anfrage zu beantworten. Rechtsgrundlage ist
              Art. 6 Abs. 1 lit. b DSGVO, soweit Ihre Anfrage auf eine
              Behandlung abzielt, im Übrigen Art. 6 Abs. 1 lit. f DSGVO.
              Teilen Sie uns dabei Gesundheitsdaten mit, verarbeiten wir diese
              zusätzlich auf Grundlage von Art. 9 Abs. 2 lit. h DSGVO.
            </p>
            <p>
              Unser E-Mail-Postfach wird von der STRATO GmbH, Otto-Ostrowski-Straße 7,
              10249 Berlin, betrieben. Die Daten werden in Deutschland
              verarbeitet. Bitte beachten Sie, dass unverschlüsselte E-Mails
              auf dem Transportweg nicht vollständig geschützt sind; für
              sensible Gesundheitsangaben ist ein Telefonat oder das Gespräch
              im Termin besser geeignet.
            </p>
          </Section>

          <Section id="terminbuchung" title="3. Online-Terminbuchung">
            <p>
              Für die Online-Terminbuchung nutzen wir die Praxissoftware Lucar
              der Alsen Ventures UG (haftungsbeschränkt), Hellkamp 58D, 20255
              Hamburg. Die Buchungsoberfläche wird auf unserer Seite
              Terminbuchung per iframe von{" "}
              <code className="px-1 bg-slate-100 rounded">lucar.app</code>{" "}
              eingebunden. Lucar verarbeitet die Daten ausschließlich in
              unserem Auftrag und nach unseren Weisungen; hierzu besteht ein
              Vertrag über Auftragsverarbeitung nach Art. 28 DSGVO.
            </p>
            <p>Im Rahmen der Buchung verarbeiten wir – je nach Formular teils freiwillig – folgende Angaben:</p>
            <List>
              <li>Vor- und Nachname, Geschlecht, Geburtsdatum</li>
              <li>E-Mail-Adresse und Telefonnummer</li>
              <li>Anschrift und Art der Krankenversicherung</li>
              <li>gewählte Praxis, Leistung und Terminzeit</li>
              <li>eine freiwillige Anmerkung zur Terminvereinbarung</li>
            </List>
            <p>
              Die Daten dienen der Terminvereinbarung, der Terminbestätigung
              und -erinnerung per E-Mail sowie der anschließenden Behandlung.
              Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO (Anbahnung und
              Durchführung des Behandlungsvertrags) sowie, soweit
              Gesundheitsdaten betroffen sind, Art. 9 Abs. 2 lit. h DSGVO in
              Verbindung mit unserer beruflichen Schweigepflicht.
            </p>
            <p>
              Lucar wird auf Servern in Deutschland betrieben (Hostinger
              International Ltd., Verarbeitungsort Deutschland). Sensible
              Patientendaten werden dort zusätzlich verschlüsselt gespeichert.
              E-Mails versendet Lucar über die STRATO GmbH (Deutschland);
              verschlüsselte Sicherungskopien liegen bei der Microsoft Ireland
              Operations Ltd. in einem Rechenzentrum innerhalb der EU. Die
              vollständige Liste der eingesetzten Unterauftragsverarbeiter
              finden Sie unter{" "}
              <ExternalLink href="https://lucar.app/subprocessors">
                lucar.app/subprocessors
              </ExternalLink>
              .
            </p>
            <p>
              Haben Sie der Reichweitenmessung zugestimmt (siehe Abschnitt 6),
              übergeben wir der Buchungsoberfläche zusätzlich Ihre
              Einstiegsseite und die Quelle Ihres Besuchs (zum Beispiel
              „google / organic“ oder UTM-Kampagnenparameter). So können wir
              erkennen, über welchen Weg eine Buchung zustande kam.
            </p>
          </Section>

          <Section id="google-maps" title="4. Google Maps">
            <p>
              Auf einigen Seiten können Sie eine Karte unserer Praxisstandorte
              von Google Maps einblenden. Anbieter ist die Google Ireland
              Limited, Gordon House, Barrow Street, Dublin 4, Irland. Die Karte
              wird erst geladen, wenn Sie auf „Karte laden“ klicken. Vorher
              wird keine Verbindung zu Google hergestellt.
            </p>
            <p>
              Nach dem Klick überträgt Ihr Browser unter anderem Ihre
              IP-Adresse, die aufgerufene Seite und technische Angaben zu
              Ihrem Gerät an Google. Google kann dabei Cookies setzen und die
              Daten auch an Server der Google LLC in den USA übermitteln.
              Rechtsgrundlage ist Ihre Einwilligung durch den Klick (Art. 6
              Abs. 1 lit. a DSGVO, § 25 Abs. 1 TDDDG). Die Übermittlung in die
              USA erfolgt auf Grundlage des EU-US Data Privacy Framework, unter
              dem Google zertifiziert ist. Die Einwilligung gilt nur für den
              jeweiligen Seitenaufruf. Weitere Informationen:{" "}
              <ExternalLink href="https://policies.google.com/privacy?hl=de">
                Datenschutzerklärung von Google
              </ExternalLink>
              .
            </p>
          </Section>

          <Section title="5. Cookies und Speicher im Browser">
            <p>
              Ohne Ihre Einwilligung speichern wir in Ihrem Browser nur Ihre
              Auswahl in den Datenschutz-Einstellungen (localStorage). Das ist
              erforderlich, damit das Einwilligungsfenster nicht bei jedem
              Seitenaufruf erneut erscheint (§ 25 Abs. 2 Nr. 2 TDDDG).
            </p>
            <p>Nur wenn Sie der Reichweitenmessung zustimmen, kommen hinzu:</p>
            <List>
              <li>
                <strong>PostHog-Kennung:</strong> ein Cookie und ein
                localStorage-Eintrag mit einer pseudonymen, zufällig erzeugten
                Gerätekennung; Speicherdauer bis zu 12 Monate oder bis zum
                Widerruf
              </li>
              <li>
                <strong>Herkunft des Besuchs:</strong> Einstiegsseite und
                Quelle im Sitzungsspeicher (sessionStorage); wird beim
                Schließen des Tabs gelöscht
              </li>
            </List>
            <p>
              Beim Widerruf wird die PostHog-Kennung zurückgesetzt.
            </p>
          </Section>

          <Section title="6. Reichweitenmessung mit PostHog">
            <p>
              Wenn Sie ausdrücklich einwilligen, verwenden wir PostHog zur
              Reichweiten- und Konversionsmessung. Anbieter ist die PostHog,
              Inc., 2261 Market St., #4008, San Francisco, CA 94114, USA. Wir
              nutzen die EU-Instanz von PostHog, die Daten werden in
              Frankfurt am Main verarbeitet. Rechtsgrundlage ist Ihre
              Einwilligung (Art. 6 Abs. 1 lit. a DSGVO, § 25 Abs. 1 TDDDG).
              Mit PostHog besteht ein Vertrag über Auftragsverarbeitung; für
              einen möglichen Zugriff aus den USA gelten
              EU-Standardvertragsklauseln.
            </p>
            <p>
              Erfasst werden aufgerufene Seite, erste Einstiegsseite,
              Verweisquelle, vorhandene UTM-Kampagnenparameter, Klicks auf
              Telefon-, E-Mail- und Buchungslinks sowie die Schritte im
              Buchungsablauf: Terminauswahl, Formularbeginn, Fehler und
              bestätigter Abschluss. Dazu kommen technische Angaben wie
              Browser- und Gerätetyp und die pseudonyme Gerätekennung.
            </p>
            <p>
              Ihre IP-Adresse wird technisch bedingt an PostHog übertragen,
              dort aber aufgrund unserer Projekteinstellung sofort verworfen
              und weder gespeichert noch zur Standortbestimmung genutzt.
              Nutzerprofile werden nicht angelegt.
              Angaben aus dem Buchungsformular, Name, Kontaktdaten,
              Anmerkungen, Leistungsname, Terminzeit und Termin-ID werden nicht
              an PostHog übermittelt. Automatische Klickerfassung und
              Sitzungsaufzeichnungen sind deaktiviert.
            </p>

            <div className="bg-blue-50 border border-blue-200 p-6 rounded-lg">
              <h3 className="text-lg font-semibold text-blue-900 mb-3 font-epilogue">
                Einwilligung widerrufen
              </h3>
              <p className="text-blue-900 mb-3">
                Sie können Ihre Auswahl jederzeit über „Datenschutz-Einstellungen“
                unten links ändern. Der Widerruf berührt die Rechtmäßigkeit der
                bis dahin erfolgten Verarbeitung nicht.
              </p>
              <a href="https://posthog.com/privacy" rel="noopener noreferrer" target="_blank" className="text-blue-900 underline">
                Datenschutzhinweise von PostHog
              </a>
            </div>
          </Section>

          <Section title="7. Speicherdauer">
            <p>
              Wir speichern personenbezogene Daten nur so lange, wie es für den
              jeweiligen Zweck erforderlich ist oder gesetzliche
              Aufbewahrungspflichten es verlangen.
            </p>
            <List>
              <li>
                <strong>Behandlungsdokumentation:</strong> 10 Jahre nach
                Abschluss der Behandlung (entsprechend § 630f Abs. 3 BGB)
              </li>
              <li>
                <strong>Rechnungen:</strong> 10 Jahre (§ 147 AO, § 14b UStG)
              </li>
              <li>
                <strong>Terminbuchungen ohne anschließende Behandlung:</strong>{" "}
                werden gelöscht, sobald sie für die Terminverwaltung nicht mehr
                benötigt werden
              </li>
              <li>
                <strong>Kontaktanfragen:</strong> nach abschließender
                Bearbeitung, sofern keine Behandlung folgt
              </li>
              <li>
                <strong>Server-Logfiles:</strong> nach den Bestimmungen von
                GitHub (siehe Abschnitt 1)
              </li>
            </List>
          </Section>

          <Section title="8. Ihre Rechte">
            <p>Sie haben gegenüber uns folgende Rechte:</p>
            <ul className="space-y-3">
              {rights.map(([right, detail]) => (
                <li key={right} className="flex items-start gap-3">
                  <span className="text-green-600 font-bold text-xl mt-0.5">✓</span>
                  <div>
                    <strong>{right}:</strong> {detail}
                  </div>
                </li>
              ))}
            </ul>

            <div className="bg-slate-50 border-l-4 border-slate-900 p-6 rounded-lg">
              <h3 className="text-lg font-semibold text-slate-900 mb-3 font-epilogue">
                Widerspruchsrecht (Art. 21 DSGVO)
              </h3>
              <p>
                Soweit wir Daten auf Grundlage unseres berechtigten Interesses
                (Art. 6 Abs. 1 lit. f DSGVO) verarbeiten, können Sie dieser
                Verarbeitung jederzeit aus Gründen, die sich aus Ihrer
                besonderen Situation ergeben, widersprechen. Wir verarbeiten
                die Daten dann nicht mehr, es sei denn, wir können zwingende
                schutzwürdige Gründe nachweisen.
              </p>
            </div>

            <H3>Beschwerderecht</H3>
            <p>
              Sie können sich bei einer Datenschutz-Aufsichtsbehörde
              beschweren (Art. 77 DSGVO). Für uns zuständig ist die
              Hamburgische Beauftragte für Datenschutz und
              Informationsfreiheit, Ludwig-Erhard-Straße 22, 20459 Hamburg,{" "}
              <ExternalLink href="https://datenschutz-hamburg.de">
                datenschutz-hamburg.de
              </ExternalLink>
              .
            </p>
            <p>
              Zur Ausübung Ihrer Rechte genügt eine formlose Nachricht an die
              oben genannten Kontaktdaten.
            </p>
          </Section>

          <Section title="9. Pflicht zur Bereitstellung und automatisierte Entscheidungen">
            <p>
              Sie sind nicht verpflichtet, uns Daten bereitzustellen. Ohne die
              für eine Terminbuchung erforderlichen Angaben können wir einen
              Termin jedoch nicht vergeben. Eine automatisierte
              Entscheidungsfindung einschließlich Profiling (Art. 22 DSGVO)
              findet nicht statt.
            </p>
          </Section>

          <Section title="10. Datensicherheit">
            <p>
              Die Verbindung zu dieser Website und zur Terminbuchung ist per
              TLS verschlüsselt. Sie erkennen das am „https://“ und am
              Schloss-Symbol in der Adresszeile Ihres Browsers. Wir treffen
              zudem technische und organisatorische Maßnahmen, um Ihre Daten
              gegen Verlust, Manipulation und unbefugten Zugriff zu schützen.
            </p>
          </Section>

          <Section title="11. Stand dieser Datenschutzerklärung">
            <p>
              Stand: <strong>September 2026</strong>. Wir passen diese
              Datenschutzerklärung an, wenn sich unsere Website, die
              eingesetzten Dienste oder die rechtlichen Vorgaben ändern. Es
              gilt die jeweils hier veröffentlichte Fassung.
            </p>
          </Section>

          {/* Contact */}
          <div className="bg-blue-50 border border-blue-200 p-6 rounded-lg">
            <h3 className="text-lg font-semibold text-blue-900 mb-3 font-epilogue">
              Fragen zum Datenschutz?
            </h3>
            <p className="text-blue-900">
              Bei Fragen zur Verarbeitung Ihrer personenbezogenen Daten oder
              zur Ausübung Ihrer Rechte wenden Sie sich bitte an:{" "}
              <a
                href="mailto:joshua@alsen.info"
                className="font-semibold hover:underline"
              >
                joshua@alsen.info
              </a>
            </p>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center">
          <p className="mb-2">
            &copy; 2026 Osteopathie Alsen – Heilpraxis für Osteopathie Hamburg. Alle Rechte
            vorbehalten.
          </p>
          <p className="text-slate-400 text-sm">
            Heilpraxis für Osteopathie | Hamburg |{" "}
            <Link href="/datenschutz/" className="hover:text-white transition-colors">
              Datenschutz
            </Link>{" "}
            |{" "}
            <Link href="/impressum/" className="hover:text-white transition-colors">
              Impressum
            </Link>
          </p>
        </div>
      </footer>
    </div>
  );
}
