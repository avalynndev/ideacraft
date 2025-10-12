"use client";

import { useState } from "react";
import { soundManager } from "@/lib/sound-manager";
import { Button } from "@/components/ui/button";

const sounds = [
  { name: "Drop", fn: () => soundManager.playDrop() },
  { name: "Bubble", fn: () => soundManager.playBubble() },
  { name: "Sparkle", fn: () => soundManager.playSparkle() },
  { name: "Click", fn: () => soundManager.playClick() },
  { name: "Notification", fn: () => soundManager.playNotification() },
  { name: "Success", fn: () => soundManager.playSuccess() },
  { name: "Error", fn: () => soundManager.playError() },
  { name: "Win", fn: () => soundManager.playWin() },
  { name: "Lose", fn: () => soundManager.playLose() },
  { name: "Pop", fn: () => soundManager.playPop() },
  { name: "Ping", fn: () => soundManager.playPing() },
];

export default function SoundDemoPage() {
  const [enabled, setEnabled] = useState(soundManager.isEnabled());

  const toggleSound = () => {
    const newState = soundManager.toggle();
    setEnabled(newState);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-8 space-y-8">
      <h1 className="text-3xl font-semibold">🎧 Sound Manager Demo</h1>
      <Button onClick={toggleSound} variant="outline">
        {enabled ? "🔊 Sound On" : "🔇 Sound Off"}
      </Button>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {sounds.map((sound) => (
          <Button
            key={sound.name}
            onClick={sound.fn}
            variant="secondary"
            className="text-base py-6"
          >
            {sound.name}
          </Button>
        ))}
      </div>
    </div>
  );
}
