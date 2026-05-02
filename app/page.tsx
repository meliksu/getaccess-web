import { Hero } from "@/components/sections/hero";
import { Pain } from "@/components/sections/pain";
import { Bento } from "@/components/sections/bento";
import { Steps } from "@/components/sections/steps";
import { Proof } from "@/components/sections/proof";
import { Faq } from "@/components/sections/faq";
import { FinalCta } from "@/components/sections/final-cta";
import { Footer } from "@/components/sections/footer";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Pain />
      <Bento />
      <Steps />
      <Proof />
      <Faq />
      <FinalCta />
      <Footer />
    </>
  );
}
