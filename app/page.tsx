"use client";

import { StarsBackground } from "@/components/ui/stars-background";
import { ShootingStars } from "@/components/ui/shooting-stars";
import CauldronPage from "@/components/cauldron";
import { Header } from "@/components/header";
import { SidebarInset } from "@/components/ui/sidebar";
import { SpellbookPage } from "@/components/spellbook";

export default function Home() {
  return (
    <>
      <CauldronPage />
      <SidebarInset className="m-2 rounded-xl border bg-transparent shadow-md flex flex-col h-[calc(100vh-3.75rem)]">
        <header className="sticky top-0 z-50 flex h-(--header-height) shrink-0 items-center gap-2 border-b bg-transparent backdrop-blur transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-(--header-height) rounded-t-xl">
          <div className="flex w-full items-center gap-1 px-4 lg:gap-2 lg:px-6">
            <div className="flex items-center gap-2">
              <h1 className="text-base font-medium">Spell book</h1>
            </div>
          </div>
        </header>
        <main className="container mx-auto px-4 overflow-x-hidden md:overflow-visible">
          <div className="min-h-screen overflow-hidden relative">
            <ShootingStars />
            <StarsBackground />
            <SpellbookPage />
          </div>
        </main>
      </SidebarInset>
    </>
  );
}
