'use client';

import { useState, useEffect } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Volume2, VolumeX, Wand2 } from 'lucide-react';
import { CauldronPage } from '@/components/cauldron';
import { SpellbookPage } from '@/components/spellbook';
import { MagicCursor } from '@/components/magic-cursor';
import { AnimatedStars } from '@/components/animated-stars';
import { soundManager } from '@/lib/sound-manager';

export default function Home() {
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setSoundEnabled(soundManager.isEnabled());
  }, []);

  const toggleSound = () => {
    const newState = soundManager.toggle();
    setSoundEnabled(newState);
  };

  if (!mounted) {
    return null;
  }

  return (
    <div className="min-h-screen relative overflow-hidden">
      <AnimatedStars />

      <div className="relative z-10">
        <header className="border-b border-border/50 backdrop-blur-sm bg-background/50">
          <div className="container mx-auto px-6 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Wand2 className="w-8 h-8 text-pink-500" />
                <h1 className="text-3xl font-bold bg-gradient-to-r from-pink-500 via-rose-500 to-orange-500 bg-clip-text text-transparent">
                  IdeaCraft
                </h1>
              </div>

              <div className="flex items-center gap-2">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={toggleSound}
                  className="hover:bg-white/10 transition-colors"
                >
                  {soundEnabled ? (
                    <Volume2 className="w-5 h-5" />
                  ) : (
                    <VolumeX className="w-5 h-5" />
                  )}
                </Button>
              </div>
            </div>
          </div>
        </header>

        <main className="container mx-auto px-6 py-8">
          <Tabs defaultValue="cauldron" className="w-full">
            <TabsList className="grid w-full max-w-md mx-auto grid-cols-2 mb-8">
              <TabsTrigger value="cauldron" className="text-base">
                Cauldron
              </TabsTrigger>
              <TabsTrigger value="spellbook" className="text-base">
                Spellbook
              </TabsTrigger>
            </TabsList>

            <TabsContent value="cauldron" className="min-h-[600px]">
              <CauldronPage />
            </TabsContent>

            <TabsContent value="spellbook" className="min-h-[600px]">
              <SpellbookPage />
            </TabsContent>
          </Tabs>
        </main>

        <footer className="border-t border-border/50 backdrop-blur-sm bg-background/50 mt-12">
          <div className="container mx-auto px-6 py-6 text-center">
            <p className="text-sm text-muted-foreground">
              Combine concepts to brew magical ideas
            </p>
          </div>
        </footer>
      </div>

      <MagicCursor />
    </div>
  );
}
