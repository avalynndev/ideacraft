"use client";

import { useState } from "react";
import { Sparkles, Wand2, X, MoreHorizontal, Search } from "lucide-react";
import { generateIdea, saveIdea } from "@/lib/idea-generator";
import { soundManager } from "@/lib/sound-manager";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

import { Progress } from "@/components/ui/progress";
import { IconBook } from "@tabler/icons-react";
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarGroup,
  SidebarGroupContent,
  SidebarInset,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import Link from "next/link";
import {
  Keerthi,
  KeerthiTrigger,
  KeerthiContent,
  KeerthiDescription,
  KeerthiHeader,
  KeerthiTitle,
  KeerthiBody,
} from "@/components/ui/keerthi";
import { Idea } from "@/types";
import { INGREDIENTS, CATEGORIES } from "@/lib/constants";
import { Separator } from "./ui/separator";
import { Badge } from "./ui/badge";
import { useSidebar } from "@/components/ui/sidebar";

export function CauldronPage() {
  const [droppedIngredients, setDroppedIngredients] = useState<string[]>([]);
  const [category, setCategory] = useState<string>("");
  const { toggleSidebar } = useSidebar();
  const [isBrewing, setIsBrewing] = useState(false);
  const [generatedIdea, setGeneratedIdea] = useState<Idea | null>(null);
  const [dragOver, setDragOver] = useState(false);
  const [showAllIngredients, setShowAllIngredients] = useState(false);
  const [showIdeaDialog, setShowIdeaDialog] = useState(false);
  const [filteredIngredients, setFilteredIngredients] = useState(INGREDIENTS);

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
      soundManager.playDrop();
    }
  };

  const removeIngredient = (ingredientId: string) => {
    setDroppedIngredients((prev) => prev.filter((id) => id !== ingredientId));
    setGeneratedIdea(null);
    soundManager.playPop();
  };

  const brewIdea = async () => {
    if (droppedIngredients.length < 2 || !category) {
      soundManager.playError();
      return;
    }

    setIsBrewing(true);
    soundManager.playSparkle();

    try {
      const idea = await generateIdea(droppedIngredients, category);
      setGeneratedIdea(idea);
      soundManager.playSuccess();
      setShowIdeaDialog(true);
    } catch (error) {
      console.error("Error brewing idea:", error);
      soundManager.playError();
    } finally {
      setIsBrewing(false);
    }
  };

  const handleSurpriseBrew = async () => {
    if (!category) {
      soundManager.playError();
      return;
    }

    soundManager.playPing();
    const randomCount = Math.floor(Math.random() * 2) + 2;
    const shuffled = [...INGREDIENTS].sort(() => Math.random() - 0.5);
    const selected = shuffled.slice(0, randomCount).map((i) => i.id);
    setDroppedIngredients(selected);
    setGeneratedIdea(null);

    setTimeout(async () => {
      setIsBrewing(true);
      try {
        const idea = await generateIdea(selected, category);
        setGeneratedIdea(idea);
        soundManager.playSuccess();
        setShowIdeaDialog(true);
      } catch (error) {
        console.error("Error brewing surprise idea:", error);
        soundManager.playError();
      } finally {
        setIsBrewing(false);
      }
    }, 500);
  };

  const handleSaveIdea = () => {
    if (generatedIdea) {
      saveIdea(generatedIdea);
      soundManager.playNotification();
      setShowIdeaDialog(false);
      setGeneratedIdea(null);
      setDroppedIngredients([]);
    }
  };

  const getIngredientById = (id: string) =>
    INGREDIENTS.find((i) => i.id === id);

  const visibleIngredients = droppedIngredients.slice(
    0,
    MAX_VISIBLE_INGREDIENTS,
  );
  const hiddenIngredients = droppedIngredients.slice(MAX_VISIBLE_INGREDIENTS);

  return (
    <>
      <Sidebar
        collapsible="icon"
        variant="floating"
        className="inset-y-11 h-[calc(100vh-2.75rem)] bg-transparent block"
      >
        <SidebarHeader className="pb-4">
          <SidebarMenu>
            <SidebarMenuItem className="block xl:hidden">
              <SidebarMenuButton
                asChild
                tooltip="Grimoire"
                className="data-[slot=sidebar-menu-button]:!p-1.5"
              >
                <Link href="/grimoire">
                  <IconBook className="!size-5" />
                  <span className="text-base font-semibold">Grimoire</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton
                asChild
                tooltip="Search"
                onClick={toggleSidebar}
                className="data-[slot=sidebar-menu-button]:!p-1.5 hidden group-data-[collapsible=icon]:flex"
              >
                <div>
                  <Search className="!size-5" />
                  <span className="text-base font-semibold">Grimoire</span>
                </div>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <div className="sticky top-5 z-10 mx-3 mt-2 group-data-[collapsible=icon]:hidden">
                <div className="relative">
                  <Input
                    type="text"
                    placeholder="Search ingredients..."
                    className="w-full rounded-xl border bg-background/70 backdrop-blur-md px-4 py-2 text-sm shadow-sm focus-visible:ring-1 focus-visible:ring-primary/40 focus-visible:border-primary placeholder:text-muted-foreground/60 transition-all duration-300"
                    onChange={(e) => {
                      const query = e.target.value.toLowerCase();
                      setFilteredIngredients(
                        INGREDIENTS.filter((ingredient) =>
                          ingredient.name.toLowerCase().includes(query),
                        ),
                      );
                    }}
                  />
                  <Sparkles className="absolute right-3 top-2.5 size-4 text-muted-foreground/70" />
                </div>
              </div>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarHeader>
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupContent>
              <SidebarMenu>
                {filteredIngredients.length === 0 ? (
                  <div className="px-4 py-8 text-center text-sm text-muted-foreground">
                    <p>No ingredients found</p>
                  </div>
                ) : (
                  filteredIngredients.map((ingredient) => (
                    <SidebarMenuItem key={ingredient.id}>
                      <SidebarMenuButton
                        tooltip={ingredient.name}
                        className="cursor-pointer transition-all duration-200 hover:opacity-90 active:scale-95 font-medium text-sm hover:bg-accent hover:text-accent-foreground dark:hover:bg-accent/50"
                        draggable
                        onDragStart={(e) => handleDragStart(e, ingredient.id)}
                        onClick={() => {
                          if (!droppedIngredients.includes(ingredient.id)) {
                            setDroppedIngredients((prev) => [
                              ...prev,
                              ingredient.id,
                            ]);
                            setGeneratedIdea(null);
                            soundManager.playBubble();
                          } else {
                            soundManager.playPop();
                          }
                        }}
                      >
                        <div className="flex items-center gap-2">
                          <span className="text-base">{ingredient.icon}</span>
                          <span className="truncate">{ingredient.name}</span>
                        </div>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))
                )}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
      <SidebarInset className="m-2 rounded-xl border bg-transparent shadow-md flex flex-col h-[calc(100vh-3.75rem)]">
        <header className="sticky top-0 z-50 flex h-(--header-height) shrink-0 items-center gap-2 border-b bg-transparent backdrop-blur transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-(--header-height) rounded-t-xl">
          <div className="flex w-full items-center gap-1 px-4 lg:gap-2 lg:px-6">
            <SidebarTrigger className="-ml-1" />
            <Separator
              orientation="vertical"
              className="mx-2 data-[orientation=vertical]:h-4"
            />
            <div className="flex items-center gap-2">
              <h1 className="text-base font-medium">Home</h1>
            </div>
          </div>
        </header>
        <main className="container mx-auto px-4 overflow-x-hidden md:overflow-visible">
          <div className="overflow-hidden relative">
            <div className="flex h-[calc(100vh-7rem)] gap-0 overflow-hidden">
              <div className="flex-1 flex flex-col items-center justify-center translate-y-[-19%] overflow-y-none">
                <div
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  onDrop={handleDrop}
                  className={`relative w-full max-w-3xl mx-auto transition-all duration-300 ${
                    dragOver ? "scale-105" : "scale-100"
                  }`}
                >
                  {/** AI Generated SVG */}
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

                  <div
                    className="absolute inset-0 flex items-center justify-center pointer-events-none"
                    style={{ top: "20%" }}
                  >
                    {droppedIngredients.length === 0 && !isBrewing && (
                      <div className="text-center bg-background/2 backdrop-blur-xl md:p-8 p-4 rounded-2xl shadow-xl text-white dark:text-foreground">
                        <Sparkles className="md:w-16 md:h-16 h-8 w-8 mx-auto mb-4 opacity-50" />
                        <p className="md:text-lg text-xs font-medium">
                          Drop ingredients into the cauldron
                        </p>
                      </div>
                    )}

                    {droppedIngredients.length > 0 && !isBrewing && (
                      <div className="flex flex-wrap gap-2 p-6 justify-center max-w-sm pointer-events-auto">
                        {visibleIngredients.map((id) => {
                          const ingredient = getIngredientById(id);
                          return ingredient ? (
                            <div
                              key={id}
                              onClick={() => removeIngredient(id)}
                              className={`px-4 py-2 rounded-lg cursor-pointertext-sm font-medium hover:opacity-80 transition-opacity border bg-background shadow-xs hover:bg-accent hover:text-accent-foreground dark:bg-input/30 dark:border-input dark:hover:bg-input/50 flex items-center gap-2`}
                            >
                              <span>{ingredient.icon}</span>
                              <span>{ingredient.name}</span>
                              <X className="w-4 h-4" />
                            </div>
                          ) : null;
                        })}

                        {hiddenIngredients.length > 0 && (
                          <Keerthi
                            open={showAllIngredients}
                            onOpenChange={setShowAllIngredients}
                          >
                            <KeerthiTrigger asChild>
                              <div className="px-4 py-2 rounded-lg cursor-pointertext-sm font-medium hover:opacity-80 transition-opacity border bg-background shadow-xs hover:bg-accent hover:text-accent-foreground dark:bg-input/30 dark:border-input dark:hover:bg-input/50 flex items-center gap-2">
                                <MoreHorizontal className="w-4 h-4 mr-1" />+
                                {hiddenIngredients.length} more
                              </div>
                            </KeerthiTrigger>
                            <KeerthiContent className="pb-12">
                              <KeerthiHeader>
                                <KeerthiTitle>All Ingredients</KeerthiTitle>
                                <KeerthiDescription>
                                  Click on any ingredient to remove it from the
                                  cauldron
                                </KeerthiDescription>
                              </KeerthiHeader>
                              <KeerthiBody>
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
                                  px-4 py-2 rounded-lg cursor-pointer text-sm font-medium
                                  hover:opacity-80 transition-opacity hover:bg-accent hover:text-accent-foreground dark:hover:bg-accent/50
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
                              </KeerthiBody>
                            </KeerthiContent>
                          </Keerthi>
                        )}
                      </div>
                    )}

                    {isBrewing && (
                      <div className="text-center bg-transparent backdrop-blur-sm p-10 rounded-2xl shadow-2xl">
                        <Sparkles className="w-20 h-20 mx-auto mb-4 animate-spin text-violet-500" />
                        <p className="text-2xl font-semibold text-white">
                          Crafting your idea...
                        </p>
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex gap-4">
                  <Button
                    onClick={brewIdea}
                    disabled={
                      droppedIngredients.length < 2 || !category || isBrewing
                    }
                    size="lg"
                    className="font-semibold px-8"
                  >
                    <Wand2 className="w-5 h-5 mr-2" />
                    Brew Idea
                  </Button>

                  <Button
                    onClick={handleSurpriseBrew}
                    disabled={!category || isBrewing}
                    size="lg"
                    variant="outline"
                    className="font-semibold px-8"
                  >
                    <Sparkles className="w-5 h-5 mr-2" />
                    Surprise Brew
                  </Button>
                </div>

                <Select
                  onValueChange={(val) => {
                    setCategory(val);
                    soundManager.playBubble();
                  }}
                  value={category}
                >
                  <SelectTrigger className="w-[150px] py-4 mt-6">
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent className="">
                    {CATEGORIES.map((cat) => (
                      <SelectItem key={cat.id} value={cat.id}>
                        {cat.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                <Keerthi
                  open={showIdeaDialog}
                  onOpenChange={(open) => {
                    setShowIdeaDialog(open);
                    if (!open) soundManager.playLose();
                  }}
                >
                  <KeerthiContent className="max-w-2xl pb-12">
                    <KeerthiHeader>
                      <KeerthiTitle className="text-2xl font-bold">
                        {generatedIdea?.title}
                      </KeerthiTitle>
                      <KeerthiDescription className="text-sm text-foreground/70">
                        {generatedIdea?.description}
                      </KeerthiDescription>
                    </KeerthiHeader>

                    {generatedIdea && (
                      <KeerthiBody>
                        <div className="space-y-4">
                          <div className="space-y-3">
                            <div className="flex justify-between items-center text-sm">
                              <span className="font-semibold">
                                Potion Strength
                              </span>
                              <span className="font-bold text-lg">
                                {generatedIdea.strength}%
                              </span>
                            </div>
                            <Progress
                              value={generatedIdea.strength}
                              className="h-2"
                            />
                          </div>

                          <div className="flex flex-wrap gap-2">
                            {generatedIdea.ingredients.map((id: string) => {
                              const ingredient = getIngredientById(id);
                              return ingredient ? (
                                <Badge key={id} variant="outline">
                                  {ingredient.icon} {ingredient.name}
                                </Badge>
                              ) : null;
                            })}
                          </div>

                          <div className="flex gap-3 pt-4">
                            <Button
                              onClick={() => {
                                handleSaveIdea();
                                soundManager.playNotification();
                              }}
                              className="font-semibold"
                              variant="default"
                            >
                              Add to Grimoire
                            </Button>
                            <Button
                              onClick={() => {
                                setShowIdeaDialog(false);
                                setGeneratedIdea(null);
                                setDroppedIngredients([]);
                                soundManager.playLose();
                              }}
                              variant="outline"
                            >
                              Discard
                            </Button>
                          </div>
                        </div>
                      </KeerthiBody>
                    )}
                  </KeerthiContent>
                </Keerthi>
              </div>
            </div>
          </div>
        </main>
      </SidebarInset>
    </>
  );
}
