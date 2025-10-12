"use client";

import { CauldronPage } from "@/components/cauldron";
import { GrimoirePage } from "@/components/grimoire";
import { ShootingStars } from "@/components/ui/shooting-stars";
import { StarsBackground } from "@/components/ui/stars-background";

export default function Home() {
  return (
    <>
      <main className="overflow-x-hidden md:overflow-visible">
        <div className="relative overflow-hidden">
          <div
            className="fixed inset-0 z-[-1] bg-cover bg-center bg-no-repeat opacity-[0.25]"
            style={{
              backgroundImage: "url('/bg.jpg')",
              backgroundAttachment: "fixed",
            }}
          />
        </div>
        <div className="pointer-events-none">
          <ShootingStars />
          <StarsBackground />
        </div>
      </main>
      <CauldronPage />
      <GrimoirePage />
    </>
  );
}
