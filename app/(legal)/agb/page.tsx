import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Allgemeine Geschäftsbedingungen",
  robots: { index: false, follow: true },
};

export default function AgbPage() {
  return (
    <>
      <h1>Allgemeine Geschäftsbedingungen</h1>
      {/* TODO: rechtsverbindliche AGB vor Launch finalisieren. */}
      <p>
        <em>Dieser Inhalt ist ein Platzhalter. Vor Launch müssen rechtsverbindliche
        AGB inklusive Widerrufsbelehrung ergänzt werden.</em>
      </p>

      <h2>1. Geltungsbereich</h2>
      <p>// TODO: Anbieter, Vertragsgegenstand, Zielgruppe</p>

      <h2>2. Vertragsschluss</h2>
      <p>// TODO: Bestellprozess, Annahmebedingungen, Bestätigung</p>

      <h2>3. Leistungen und Pricing</h2>
      <p>
        Free-Tier dauerhaft kostenlos. Pro-Funktionen werden über In-App-Purchases
        abgerechnet — die jeweils aktuellen Preise sind in den Stores hinterlegt.
      </p>

      <h2>4. Widerrufsrecht</h2>
      <p>// TODO: Widerrufsbelehrung nach § 312g BGB</p>

      <h2>5. Haftung</h2>
      <p>// TODO: Haftungsausschlüsse und -beschränkungen</p>

      <h2>6. Schlussbestimmungen</h2>
      <p>
        Es gilt deutsches Recht. Gerichtsstand für Vollkaufleute ist // TODO.
      </p>
    </>
  );
}
