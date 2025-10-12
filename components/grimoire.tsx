"use client";

import { useEffect, useState } from "react";
import {
  getSavedIdeas,
  deleteIdea,
  toggleFavorite,
} from "@/lib/idea-generator";
import { Idea } from "@/types";
import { INGREDIENTS } from "@/lib/constants";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Heart, Trash2, RefreshCw, Home, Book } from "lucide-react";
import { soundManager } from "@/lib/sound-manager";
import { SidebarInset } from "./ui/sidebar";
import { Separator } from "./ui/separator";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Progress } from "./ui/progress";
import { ScrollArea } from "./ui/scroll-area";
import { cn } from "@/lib/utils";
import Link from "next/link";

export function GrimoirePage({ page = false }: { page?: boolean }) {
  const [ideas, setIdeas] = useState<Idea[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [filter, setFilter] = useState<"all" | "favorites">("all");

  const loadIdeas = async () => {
    setIsLoading(true);
    try {
      const saved = await getSavedIdeas();
      setIdeas(saved.sort((a, b) => b.timestamp - a.timestamp));
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadIdeas();
  }, []);

  const handleReload = () => {
    loadIdeas();
    soundManager.playSparkle();
  };

  const handleDelete = (id: string) => {
    deleteIdea(id);
    loadIdeas();
    soundManager.playPop();
  };

  const handleToggleFavorite = (id: string) => {
    const idea = ideas.find((i) => i.id === id);
    toggleFavorite(id);
    loadIdeas();

    if (idea?.isFavorite) {
      soundManager.playDrop();
    } else {
      soundManager.playBubble();
    }
  };

  const handleFilterChange = (v: "all" | "favorites") => {
    setFilter(v);
    soundManager.playClick();
  };

  const getIngredientById = (id: string) =>
    INGREDIENTS.find((i) => i.id === id);

  const formatTimestamp = (timestamp: number) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return "Just now";
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays < 7) return `${diffDays}d ago`;

    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: date.getFullYear() !== now.getFullYear() ? "numeric" : undefined,
    });
  };

  const filteredIdeas = ideas.filter((idea) =>
    filter === "favorites" ? idea.isFavorite : true,
  );

  return (
    <SidebarInset
      className={cn(
        "m-2 rounded-xl border bg-transparent shadow-sm flex-col h-[calc(100vh-3.75rem)]",
        page ? "flex" : "hidden xl:flex",
      )}
    >
      <ScrollArea className="h-full [&>div>div::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
        <header className="sticky top-0 z-50 flex h-(--header-height) shrink-0 items-center gap-2 border-b bg-transparent backdrop-blur rounded-t-xl transition-[width,height] ease-linear">
          <div className="flex w-full items-center gap-1 px-4 lg:gap-2 lg:px-6">
            {page ? (
              <Link href="/" onClick={() => soundManager.playPing()}>
                <Home className="w-6 h-6 text-muted-foreground -ml-1" />
              </Link>
            ) : (
              <Book className="w-4 h-4 -ml-1" />
            )}
            <Separator
              orientation="vertical"
              className="mx-2 data-[orientation=vertical]:h-4"
            />
            <div className="flex items-center gap-2">
              <h1 className="text-base font-medium">Grimoire</h1>
            </div>
          </div>
        </header>

        <main className="container mx-auto px-4 overflow-x-hidden md:overflow-visible">
          <div className="overflow-hidden relative">
            <div className="space-y-6 p-4 pt-10">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-3xl font-bold text-foreground">
                    Your Grimoire
                  </h2>
                  <p className="text-sm text-muted-foreground mt-1">
                    {filteredIdeas.length}{" "}
                    {filteredIdeas.length === 1 ? "idea" : "ideas"}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <Select value={filter} onValueChange={handleFilterChange}>
                    <SelectTrigger className="w-[140px]">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Ideas</SelectItem>
                      <SelectItem value="favorites">Favorites</SelectItem>
                    </SelectContent>
                  </Select>
                  <Button
                    onClick={handleReload}
                    disabled={isLoading}
                    variant="outline"
                    size="sm"
                  >
                    <RefreshCw
                      className={`w-4 h-4 ${isLoading ? "animate-spin" : ""}`}
                    />
                  </Button>
                </div>
              </div>

              <div
                className={cn(
                  "grid gap-4",
                  page
                    ? "grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
                    : "grid-cols-1 2xl:grid-cols-2",
                )}
              >
                {filteredIdeas.map((idea) => (
                  <Card
                    key={idea.id}
                    className="border bg-transparent backdrop-blur"
                  >
                    <CardHeader>
                      <div className="flex items-start justify-between gap-2">
                        <CardTitle className="text-lg font-semibold">
                          {idea.title}
                        </CardTitle>
                        <div className="flex gap-1 flex-shrink-0">
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8"
                            onClick={() => handleToggleFavorite(idea.id)}
                          >
                            <Heart
                              className={`w-4 h-4 ${
                                idea.isFavorite
                                  ? "fill-current text-red-500"
                                  : ""
                              }`}
                            />
                          </Button>
                          <Button
                            variant="destructive"
                            size="icon"
                            className="h-8 w-8"
                            onClick={() => handleDelete(idea.id)}
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                      <CardDescription className="text-sm">
                        {idea.description}
                      </CardDescription>
                    </CardHeader>

                    <CardContent className="space-y-3">
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-muted-foreground">
                            Strength:
                          </span>
                          <span className="font-medium">{idea.strength}%</span>
                        </div>
                        <Progress value={idea.strength} className="h-2" />
                      </div>

                      <div className="flex flex-wrap gap-1.5">
                        {idea.ingredients.map((id) => {
                          const ingredient = getIngredientById(id);
                          return ingredient ? (
                            <Badge key={id} variant="outline">
                              {ingredient.icon} {ingredient.name}
                            </Badge>
                          ) : null;
                        })}
                      </div>

                      <div className="text-xs text-muted-foreground pt-2 border-t">
                        {formatTimestamp(idea.timestamp)}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {filteredIdeas.length === 0 && (
                <div className="text-center py-48">
                  <p className="text-muted-foreground">
                    {filter === "favorites"
                      ? "No favorite ideas yet"
                      : "No ideas yet"}
                  </p>
                </div>
              )}

              <div className="mt-8 mb-24 p-6 rounded-lg border bg-transparent backdrop-blur">
                <h3 className="text-lg font-semibold mb-2">Statistics</h3>
                <div className="space-y-1 text-sm text-muted-foreground">
                  <p>Total ideas: {ideas.length}</p>
                  <p>Favorites: {ideas.filter((i) => i.isFavorite).length}</p>
                  <p>
                    Average strength:{" "}
                    {ideas.length > 0
                      ? Math.round(
                          ideas.reduce((sum, i) => sum + i.strength, 0) /
                            ideas.length,
                        )
                      : 0}
                    %
                  </p>
                </div>
              </div>
            </div>
          </div>
        </main>
      </ScrollArea>
    </SidebarInset>
  );
}
