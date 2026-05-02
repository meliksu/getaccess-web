"use client";

import { SectionShell } from "./section-shell";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    q: "Wie sicher sind meine Daten?",
    a: "Alle Profil-, Match- und Voice-Daten liegen DSGVO-konform in der EU (Firebase europe-west). Voice-Aufnahmen werden nach der Transkription nicht dauerhaft gespeichert. Cloud-Functions terminieren ohne Persistenz von Klartext-Audio.",
  },
  {
    q: "Was passiert mit meinen Kontakten?",
    a: "Standardmäßig sind importierte Kontakte privat — sie bleiben in deinem CRM und tauchen in keinem Cross-User-Match auf. Erst wenn du einen Kontakt explizit für Matching freigibst (Toggle pro Kontakt oder beim Bulk-Import), wird er Teil der Match-Pipeline.",
  },
  {
    q: "Kostet GetAccess etwas?",
    a: "Free-Tier mit Basis-Match-Funktionen ist dauerhaft kostenlos. Pro-Funktionen (unbegrenzte Opportunities, Live-Match-Push, Bid-Marketplace) kommen mit Phase 17 — Pricing wird vor Launch finalisiert. Mit Affiliate-Code bekommst du 30 Tage Pro geschenkt.",
  },
  {
    q: "Nur für iOS oder auch Android?",
    a: "iOS und Android nativ. Built mit Expo + React Native, OTA-Updates für die meisten Features. Push-Notifications und 3D-Netzwerk-Grid kommen mit dem nächsten Native-Build.",
  },
  {
    q: "Was unterscheidet GetAccess von einem normalen CRM?",
    a: "Ein CRM ist eine Datenbank — du musst aktiv suchen. GetAccess ist ein Push-System: die KI scannt täglich proaktiv dein Netzwerk auf Match-Möglichkeiten und schickt dir die Top-Opportunities. CRM-Pflege passiert nebenbei via Voice-Notizen und Visitenkarten-Scan.",
  },
  {
    q: "Wer steckt dahinter?",
    a: "Ein kleines Team aus Vertriebs- und Engineering-Background. Bootstrapped, kein VC-Druck, kein Surveillance-Capitalism-Geschäftsmodell. Wir verdienen an Pro-Subscriptions, nicht an deinen Daten.",
  },
];

export function Faq() {
  return (
    <SectionShell
      eyebrow="Antworten"
      heading="Was du wissen musst, bevor du installierst."
      intro="Sicherheit, Preis, Kontakte. Wenn deine Frage hier nicht steht — schreib uns."
      align="center"
    >
      <div className="mx-auto max-w-3xl">
        <Accordion type="single" collapsible className="space-y-3">
          {faqs.map((f, i) => (
            <AccordionItem key={f.q} value={`item-${i}`}>
              <AccordionTrigger>{f.q}</AccordionTrigger>
              <AccordionContent>{f.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </SectionShell>
  );
}
