"use client";

import { useState } from "react";
import { Sparkles, Wand2, X, MoreHorizontal } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { IconInnerShadowTop } from "@tabler/icons-react";
import { ChevronRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenuSub,
  SidebarMenuSubItem,
  SidebarMenuSubButton,
  SidebarInset,
} from "@/components/ui/sidebar";
import Link from "next/link";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Header } from "./header";
import { ScrollArea } from "./ui/scroll-area";
import { ShootingStars } from "./ui/shooting-stars";
import { StarsBackground } from "./ui/stars-background";

const INGREDIENTS = [
  { id: "ai", name: "AI", icon: "🤖", color: "from-blue-500 to-cyan-500" },
  {
    id: "blockchain",
    name: "Blockchain",
    icon: "⛓️",
    color: "from-purple-500 to-pink-500",
  },
  { id: "vr", name: "VR", icon: "🥽", color: "from-indigo-500 to-blue-500" },
  { id: "iot", name: "IoT", icon: "📡", color: "from-green-500 to-teal-500" },
  {
    id: "quantum",
    name: "Quantum",
    icon: "⚛️",
    color: "from-violet-500 to-purple-500",
  },
  {
    id: "social",
    name: "Social",
    icon: "👥",
    color: "from-pink-500 to-rose-500",
  },
  {
    id: "gaming",
    name: "Gaming",
    icon: "🎮",
    color: "from-red-500 to-orange-500",
  },
  {
    id: "health",
    name: "Health",
    icon: "❤️",
    color: "from-rose-500 to-pink-500",
  },
];

export default function CauldronPage() {
  const [droppedIngredients, setDroppedIngredients] = useState<string[]>([]);
  const [isBrewing, setIsBrewing] = useState(false);
  const [generatedIdea, setGeneratedIdea] = useState<any>(null);
  const [dragOver, setDragOver] = useState(false);
  const [showAllIngredients, setShowAllIngredients] = useState(false);

  const MAX_VISIBLE_INGREDIENTS = 3;

  const handleDragStart = (e: React.DragEvent, ingredientId: string) => {
    e.dataTransfer.setData("ingredientId", ingredientId);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(true);
  };

  const handleDragLeave = () => {
    setDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);

    const ingredientId = e.dataTransfer.getData("ingredientId");
    if (ingredientId && !droppedIngredients.includes(ingredientId)) {
      setDroppedIngredients((prev) => [...prev, ingredientId]);
      setGeneratedIdea(null);
    }
  };

  const removeIngredient = (ingredientId: string) => {
    setDroppedIngredients((prev) => prev.filter((id) => id !== ingredientId));
    setGeneratedIdea(null);
  };

  const brewIdea = () => {
    if (droppedIngredients.length < 2) {
      return;
    }

    setIsBrewing(true);

    setTimeout(() => {
      const idea = {
        title: "Revolutionary Idea",
        description: "An innovative concept combining multiple technologies",
        strength: Math.floor(Math.random() * 30) + 70,
        ingredients: droppedIngredients,
      };
      setGeneratedIdea(idea);
      setIsBrewing(false);
    }, 2000);
  };

  const handleSurpriseBrew = () => {
    const randomCount = Math.floor(Math.random() * 2) + 2;
    const shuffled = [...INGREDIENTS].sort(() => Math.random() - 0.5);
    const selected = shuffled.slice(0, randomCount).map((i) => i.id);
    setDroppedIngredients(selected);
    setGeneratedIdea(null);

    setTimeout(() => {
      brewIdea();
    }, 500);
  };

  const getIngredientById = (id: string) =>
    INGREDIENTS.find((i) => i.id === id);

  const visibleIngredients = droppedIngredients.slice(
    0,
    MAX_VISIBLE_INGREDIENTS
  );
  const hiddenIngredients = droppedIngredients.slice(MAX_VISIBLE_INGREDIENTS);

  return (
    <>
      <Sidebar
        collapsible="icon"
        variant="floating"
        className="inset-y-11 h-[calc(100vh-2.75rem)] bg-transparent"
      >
        <SidebarHeader>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton
                asChild
                tooltip="Home"
                className="data-[slot=sidebar-menu-button]:!p-1.5"
              >
                <Link href="/">
                  <IconInnerShadowTop className="!size-5" />
                  <span className="text-base font-semibold">Home</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarHeader>

        <SidebarContent>
          <SidebarGroup>
            <SidebarMenu>
              {siteConfig.navMain.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild tooltip={item.title}>
                    <Link href={item.url}>
                      <item.icon className="!size-4" />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroup>
          <SidebarGroup>
            <SidebarGroupLabel className="text-sm font-semibold">
              Concept Ingredients
            </SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {INGREDIENTS.map((ingredient) => (
                  <SidebarMenuItem key={ingredient.id}>
                    <SidebarMenuButton
                      asChild
                      tooltip={ingredient.name}
                      className={`cursor-move transition-all duration-200
                bg-gradient-to-r ${ingredient.color} text-white
                hover:opacity-90 active:scale-95
                font-medium text-sm
              `}
                      draggable
                      onDragStart={(e) => handleDragStart(e, ingredient.id)}
                    >
                      <div className="flex items-center gap-2">
                        <span className="text-base">{ingredient.icon}</span>
                        <span>{ingredient.name}</span>
                      </div>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
      <SidebarInset className="m-2 rounded-xl border bg-transparent shadow-md flex flex-col h-[calc(100vh-3.75rem)]">
        <Header />
        <main className="container mx-auto px-4 overflow-x-hidden md:overflow-visible">
          <div className="min-h-screen overflow-hidden relative">
            <ShootingStars />
            <StarsBackground />
            <div className="flex h-[calc(100vh-5.75rem)] gap-0 overflow-hidden">
              <div className="flex-1 flex flex-col items-center justify-center translate-y-[-15%] overflow-y-none">
                <div
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  onDrop={handleDrop}
                  className={`
            relative w-full max-w-3xl mx-auto
            transition-all duration-300
            ${dragOver ? "scale-105" : "scale-100"}
          `}
                >
                  <svg
                    viewBox="0 0 800 900"
                    className={`w-full h-auto drop-shadow-2xl ${
                      isBrewing ? "animate-pulse" : ""
                    }`}
                  >
                    <defs>
                      <linearGradient
                        id="cauldronMetal"
                        x1="0%"
                        y1="0%"
                        x2="0%"
                        y2="100%"
                      >
                        <stop offset="0%" stopColor="#4a5568" />
                        <stop offset="50%" stopColor="#2d3748" />
                        <stop offset="100%" stopColor="#1a202c" />
                      </linearGradient>
                      <linearGradient
                        id="cauldronDark"
                        x1="0%"
                        y1="0%"
                        x2="0%"
                        y2="100%"
                      >
                        <stop offset="0%" stopColor="#1a202c" />
                        <stop offset="100%" stopColor="#0f1419" />
                      </linearGradient>
                      <linearGradient
                        id="potionGradient"
                        x1="0%"
                        y1="0%"
                        x2="0%"
                        y2="100%"
                      >
                        <stop
                          offset="0%"
                          stopColor="#ec4899"
                          stopOpacity="0.8"
                        />
                        <stop
                          offset="100%"
                          stopColor="#8b5cf6"
                          stopOpacity="0.9"
                        />
                      </linearGradient>
                      <filter id="glow">
                        <feGaussianBlur stdDeviation="8" result="coloredBlur" />
                        <feMerge>
                          <feMergeNode in="coloredBlur" />
                          <feMergeNode in="SourceGraphic" />
                        </feMerge>
                      </filter>
                      <radialGradient id="metalShine">
                        <stop
                          offset="0%"
                          stopColor="#718096"
                          stopOpacity="0.8"
                        />
                        <stop
                          offset="100%"
                          stopColor="#2d3748"
                          stopOpacity="0.2"
                        />
                      </radialGradient>
                    </defs>

                    {/* Shadow */}
                    <ellipse
                      cx="400"
                      cy="850"
                      rx="280"
                      ry="30"
                      fill="#000"
                      opacity="0.3"
                    />

                    {/* Cauldron Body - Main Pot */}
                    <path
                      d="M 200 350 
                 Q 180 380, 180 450 
                 L 180 650 
                 Q 180 720, 220 750 
                 L 580 750 
                 Q 620 720, 620 650 
                 L 620 450 
                 Q 620 380, 600 350 Z"
                      fill="url(#cauldronMetal)"
                      stroke="#1a202c"
                      strokeWidth="6"
                    />

                    {/* Inner Shadow */}
                    <path
                      d="M 220 360 
                 Q 200 390, 200 450 
                 L 200 640 
                 Q 200 700, 235 725 
                 L 565 725 
                 Q 600 700, 600 640 
                 L 600 450 
                 Q 600 390, 580 360 Z"
                      fill="url(#cauldronDark)"
                      opacity="0.6"
                    />

                    {/* Cauldron Rim/Opening - Top ellipse */}
                    <ellipse
                      cx="400"
                      cy="350"
                      rx="210"
                      ry="50"
                      fill="url(#metalShine)"
                      stroke="#4a5568"
                      strokeWidth="8"
                    />
                    <ellipse
                      cx="400"
                      cy="345"
                      rx="200"
                      ry="45"
                      fill="#1a202c"
                      stroke="#2d3748"
                      strokeWidth="4"
                    />

                    {/* Bubbles when brewing */}
                    {isBrewing && (
                      <>
                        <circle
                          cx="350"
                          cy="520"
                          r="12"
                          fill="#fbbf24"
                          opacity="0.9"
                        >
                          <animate
                            attributeName="cy"
                            values="520;420;320"
                            dur="2.5s"
                            repeatCount="indefinite"
                          />
                          <animate
                            attributeName="opacity"
                            values="0.9;0.5;0"
                            dur="2.5s"
                            repeatCount="indefinite"
                          />
                          <animate
                            attributeName="r"
                            values="12;8;4"
                            dur="2.5s"
                            repeatCount="indefinite"
                          />
                        </circle>
                        <circle
                          cx="400"
                          cy="540"
                          r="10"
                          fill="#f59e0b"
                          opacity="0.9"
                        >
                          <animate
                            attributeName="cy"
                            values="540;440;340"
                            dur="3s"
                            repeatCount="indefinite"
                          />
                          <animate
                            attributeName="opacity"
                            values="0.9;0.5;0"
                            dur="3s"
                            repeatCount="indefinite"
                          />
                          <animate
                            attributeName="r"
                            values="10;7;3"
                            dur="3s"
                            repeatCount="indefinite"
                          />
                        </circle>
                        <circle
                          cx="450"
                          cy="530"
                          r="11"
                          fill="#fbbf24"
                          opacity="0.9"
                        >
                          <animate
                            attributeName="cy"
                            values="530;430;330"
                            dur="2.2s"
                            repeatCount="indefinite"
                          />
                          <animate
                            attributeName="opacity"
                            values="0.9;0.5;0"
                            dur="2.2s"
                            repeatCount="indefinite"
                          />
                          <animate
                            attributeName="r"
                            values="11;7;3"
                            dur="2.2s"
                            repeatCount="indefinite"
                          />
                        </circle>
                        <circle
                          cx="320"
                          cy="510"
                          r="9"
                          fill="#f59e0b"
                          opacity="0.9"
                        >
                          <animate
                            attributeName="cy"
                            values="510;410;310"
                            dur="2.8s"
                            repeatCount="indefinite"
                          />
                          <animate
                            attributeName="opacity"
                            values="0.9;0.5;0"
                            dur="2.8s"
                            repeatCount="indefinite"
                          />
                          <animate
                            attributeName="r"
                            values="9;6;2"
                            dur="2.8s"
                            repeatCount="indefinite"
                          />
                        </circle>
                        <circle
                          cx="480"
                          cy="515"
                          r="10"
                          fill="#fbbf24"
                          opacity="0.9"
                        >
                          <animate
                            attributeName="cy"
                            values="515;415;315"
                            dur="2.6s"
                            repeatCount="indefinite"
                          />
                          <animate
                            attributeName="opacity"
                            values="0.9;0.5;0"
                            dur="2.6s"
                            repeatCount="indefinite"
                          />
                          <animate
                            attributeName="r"
                            values="10;6;2"
                            dur="2.6s"
                            repeatCount="indefinite"
                          />
                        </circle>
                      </>
                    )}

                    {/* Left Handle */}
                    <path
                      d="M 200 400 Q 120 420, 100 500 Q 95 540, 120 560"
                      fill="none"
                      stroke="url(#cauldronMetal)"
                      strokeWidth="20"
                      strokeLinecap="round"
                    />
                    <path
                      d="M 200 400 Q 120 420, 100 500 Q 95 540, 120 560"
                      fill="none"
                      stroke="#1a202c"
                      strokeWidth="12"
                      strokeLinecap="round"
                    />

                    {/* Right Handle */}
                    <path
                      d="M 600 400 Q 680 420, 700 500 Q 705 540, 680 560"
                      fill="none"
                      stroke="url(#cauldronMetal)"
                      strokeWidth="20"
                      strokeLinecap="round"
                    />
                    <path
                      d="M 600 400 Q 680 420, 700 500 Q 705 540, 680 560"
                      fill="none"
                      stroke="#1a202c"
                      strokeWidth="12"
                      strokeLinecap="round"
                    />

                    {/* Metal Bands */}
                    <ellipse
                      cx="400"
                      cy="480"
                      rx="195"
                      ry="15"
                      fill="#4a5568"
                      opacity="0.6"
                    />
                    <ellipse
                      cx="400"
                      cy="600"
                      rx="190"
                      ry="15"
                      fill="#4a5568"
                      opacity="0.6"
                    />

                    {/* Legs */}
                    <rect
                      x="280"
                      y="750"
                      width="30"
                      height="80"
                      fill="url(#cauldronMetal)"
                      rx="8"
                    />
                    <rect
                      x="490"
                      y="750"
                      width="30"
                      height="80"
                      fill="url(#cauldronMetal)"
                      rx="8"
                    />
                    <rect
                      x="385"
                      y="750"
                      width="30"
                      height="80"
                      fill="url(#cauldronMetal)"
                      rx="8"
                    />
                  </svg>

                  {/* Content Overlay */}
                  <div
                    className="absolute inset-0 flex items-center justify-center pointer-events-none"
                    style={{ top: "20%" }}
                  >
                    {droppedIngredients.length === 0 && !isBrewing && (
                      <div className="text-center bg-muted backdrop-blur-sm p-8 rounded-2xl shadow-xl">
                        <Sparkles className="w-16 h-16 mx-auto mb-4 opacity-50" />
                        <p className="text-lg font-medium">
                          Drop ingredients into the cauldron
                        </p>
                      </div>
                    )}

                    {droppedIngredients.length > 0 && !isBrewing && (
                      <div className="flex flex-wrap gap-2 p-6 justify-center max-w-md pointer-events-auto">
                        {visibleIngredients.map((id) => {
                          const ingredient = getIngredientById(id);
                          return ingredient ? (
                            <div
                              key={id}
                              onClick={() => removeIngredient(id)}
                              className={`
                        px-4 py-2 rounded-lg cursor-pointer
                        bg-gradient-to-r ${ingredient.color}
                        text-white text-sm font-medium
                        hover:opacity-80 transition-opacity
                        flex items-center gap-2 shadow-lg
                      `}
                            >
                              <span>{ingredient.icon}</span>
                              <span>{ingredient.name}</span>
                              <X className="w-4 h-4" />
                            </div>
                          ) : null;
                        })}

                        {hiddenIngredients.length > 0 && (
                          <Dialog
                            open={showAllIngredients}
                            onOpenChange={setShowAllIngredients}
                          >
                            <DialogTrigger asChild>
                              <Button
                                variant="secondary"
                                size="sm"
                                className="rounded-lg"
                              >
                                <MoreHorizontal className="w-4 h-4 mr-1" />+
                                {hiddenIngredients.length} more
                              </Button>
                            </DialogTrigger>
                            <DialogContent>
                              <DialogHeader>
                                <DialogTitle>All Ingredients</DialogTitle>
                                <DialogDescription>
                                  Click on any ingredient to remove it from the
                                  cauldron
                                </DialogDescription>
                              </DialogHeader>
                              <div className="flex flex-wrap gap-2 mt-4">
                                {droppedIngredients.map((id) => {
                                  const ingredient = getIngredientById(id);
                                  return ingredient ? (
                                    <div
                                      key={id}
                                      onClick={() => {
                                        removeIngredient(id);
                                        if (
                                          droppedIngredients.length <=
                                          MAX_VISIBLE_INGREDIENTS + 1
                                        ) {
                                          setShowAllIngredients(false);
                                        }
                                      }}
                                      className={`
                                px-4 py-2 rounded-lg cursor-pointer
                                bg-gradient-to-r ${ingredient.color}
                                text-white text-sm font-medium
                                hover:opacity-80 transition-opacity
                                flex items-center gap-2 shadow-lg
                              `}
                                    >
                                      <span>{ingredient.icon}</span>
                                      <span>{ingredient.name}</span>
                                      <X className="w-4 h-4" />
                                    </div>
                                  ) : null;
                                })}
                              </div>
                            </DialogContent>
                          </Dialog>
                        )}
                      </div>
                    )}

                    {isBrewing && (
                      <div className="text-center bg-transparent backdrop-blur-sm p-10 rounded-2xl shadow-2xl">
                        <Sparkles className="w-20 h-20 mx-auto mb-4 animate-spin text-pink-500" />
                        <p className="text-2xl font-semibold text-foreground">
                          Crafting your idea...
                        </p>
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex gap-4">
                  <Button
                    onClick={brewIdea}
                    disabled={droppedIngredients.length < 2 || isBrewing}
                    size="lg"
                    className="bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 text-white font-semibold shadow-lg px-8"
                  >
                    <Wand2 className="w-5 h-5 mr-2" />
                    Brew Idea
                  </Button>

                  <Button
                    onClick={handleSurpriseBrew}
                    disabled={isBrewing}
                    size="lg"
                    variant="outline"
                    className="font-semibold px-8"
                  >
                    <Sparkles className="w-5 h-5 mr-2" />
                    Surprise Brew
                  </Button>
                </div>

                {generatedIdea && (
                  <Card className="w-full max-w-2xl bg-gradient-to-br from-amber-50/80 to-orange-50/80 dark:from-amber-950/30 dark:to-orange-950/30 border-2 border-amber-300/50 dark:border-amber-700/50 shadow-2xl">
                    <CardHeader>
                      <CardTitle className="text-2xl font-bold bg-gradient-to-r from-pink-600 to-rose-600 bg-clip-text text-transparent">
                        {generatedIdea.title}
                      </CardTitle>
                      <CardDescription className="text-base text-foreground/80">
                        {generatedIdea.description}
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        <div className="flex justify-between items-center text-sm">
                          <span className="font-semibold">Potion Strength</span>
                          <span className="font-bold text-pink-600 dark:text-pink-400 text-lg">
                            {generatedIdea.strength}%
                          </span>
                        </div>
                        <Progress
                          value={generatedIdea.strength}
                          className="h-3"
                        />
                      </div>

                      <div className="flex flex-wrap gap-2 mt-5">
                        {generatedIdea.ingredients.map((id: string) => {
                          const ingredient = getIngredientById(id);
                          return ingredient ? (
                            <div
                              key={id}
                              className={`
                        px-3 py-1.5 rounded-full text-xs font-medium text-white
                        bg-gradient-to-r ${ingredient.color} shadow-md
                      `}
                            >
                              {ingredient.icon} {ingredient.name}
                            </div>
                          ) : null;
                        })}
                      </div>
                    </CardContent>
                    <CardFooter>
                      <Button
                        className="w-full bg-gradient-to-r from-teal-500 to-emerald-500 hover:from-teal-600 hover:to-emerald-600 text-white font-semibold"
                        size="lg"
                      >
                        Add to Grimoire
                      </Button>
                    </CardFooter>
                  </Card>
                )}
              </div>
            </div>
          </div>
        </main>
      </SidebarInset>
    </>
  );
}
