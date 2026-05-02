import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Datenschutzerklärung",
  robots: { index: false, follow: true },
};

export default function DatenschutzPage() {
  return (
    <>
      <h1>Datenschutzerklärung</h1>
      {/* TODO: durch finalen DSGVO-Text vor Launch ersetzen — am besten via DPA/Anwalt. */}
      <p>
        <em>Dieser Text ist ein Platzhalter und muss vor dem Launch durch eine
        rechtsverbindliche Datenschutzerklärung ersetzt werden.</em>
      </p>

      <h2>1. Verantwortlicher</h2>
      <p>// TODO: Name · Anschrift · Kontakt</p>

      <h2>2. Datenverarbeitung beim Besuch der Webseite</h2>
      <p>
        Beim Aufruf dieser Webseite werden technisch notwendige Daten (IP-Adresse,
        Zeitstempel, User-Agent) durch unseren Hosting-Anbieter Vercel verarbeitet.
        Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO.
      </p>

      <h2>3. Cookies</h2>
      <p>// TODO: Cookie-Verwendung dokumentieren (aktuell: keine).</p>

      <h2>4. App-bezogene Datenverarbeitung</h2>
      <p>
        Die GetAccess-App speichert Profil-, Kontakt- und Match-Daten DSGVO-konform
        in der EU (Firebase europe-west). Voice-Aufnahmen werden ausschließlich für
        die Transkription temporär verarbeitet und nicht dauerhaft gespeichert.
      </p>

      <h2>5. Ihre Rechte</h2>
      <p>
        Sie haben jederzeit das Recht auf Auskunft, Berichtigung, Löschung,
        Einschränkung der Verarbeitung, Datenübertragbarkeit und Widerspruch.
        Beschwerden können bei der zuständigen Aufsichtsbehörde eingereicht werden.
      </p>
    </>
  );
}
