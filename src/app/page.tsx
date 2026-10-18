import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { ClassGrid } from "@/components/ClassGrid";
import { Pricing } from "@/components/Pricing";
import { Instructors } from "@/components/Instructors";
import { CtaFooter } from "@/components/CtaFooter";

export default function Home() {
  return (
    <>
      <Header />
      <main className="overflow-hidden bg-cream">
        <Hero />
        <ClassGrid />
        <Pricing />
        {/*
          Instructors + footer share one olive block that fills at least the
          whole screen, so jumping to #team shows only this block, with no strip of
          the previous section showing.
        */}
        <div className="flex min-h-svh flex-col bg-olive">
          <Instructors />
          <CtaFooter />
        </div>
      </main>
    </>
  );
}
