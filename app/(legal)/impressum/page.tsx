import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Impressum",
  robots: { index: false, follow: true },
};

export default function ImpressumPage() {
  return (
    <>
      <h1>Impressum</h1>
      {/* TODO: vor Launch mit echten Anbieter-Angaben befüllen (§ 5 TMG, § 55 RStV). */}
      <p>
        <em>Dieser Inhalt ist ein Platzhalter und muss vor dem Launch mit den
        verpflichtenden Angaben nach § 5 TMG ergänzt werden.</em>
      </p>

      <h2>Anbieter</h2>
      <p>
        // TODO: Firma · Inhaber · Anschrift
      </p>

      <h2>Kontakt</h2>
      <p>// TODO: Telefon · E-Mail</p>

      <h2>Umsatzsteuer-ID</h2>
      <p>// TODO: USt-IdNr. nach § 27 a UStG</p>

      <h2>Verantwortlich für den Inhalt nach § 55 Abs. 2 RStV</h2>
      <p>// TODO: Name + Anschrift</p>
    </>
  );
}
