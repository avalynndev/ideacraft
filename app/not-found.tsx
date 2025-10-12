import { ShootingStars } from "@/components/ui/shooting-stars";
import { SidebarInset } from "@/components/ui/sidebar";
import { StarsBackground } from "@/components/ui/stars-background";

export default function NotFound() {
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
      <SidebarInset className="m-2 rounded-xl border bg-transparent shadow-md backdrop-blur-sm xl:flex flex-col h-[calc(100vh-3.75rem)]">
        <div className="flex h-screen flex-col items-center justify-center">
          <div className="flex items-center">
            <h1 className="border-r border-black/30 pr-6 text-2xl font-medium leading-[49px] dark:border-white/30">
              404
            </h1>
            <h2 className="ml-6 text-sm font-normal leading-[49px]">
              This page could not be found.
            </h2>
          </div>
        </div>
      </SidebarInset>
    </>
  );
}
