'use client';

import { useEffect, useState } from 'react';
import { getSavedIdeas, deleteIdea, toggleFavorite } from '@/lib/idea-generator';
import { Idea } from '@/types';
import { INGREDIENTS } from '@/lib/constants';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Heart, Trash2, BookOpen } from 'lucide-react';
import { soundManager } from '@/lib/sound-manager';

export function SpellbookPage() {
    const [ideas, setIdeas] = useState<Idea[]>([]);

    useEffect(() => {
        loadIdeas();
    }, []);

    const loadIdeas = () => {
        const saved = getSavedIdeas();
        setIdeas(saved.sort((a, b) => b.timestamp - a.timestamp));
    };

    const handleDelete = (id: string) => {
        deleteIdea(id);
        loadIdeas();
        soundManager.playDrop();
    };

    const handleToggleFavorite = (id: string) => {
        toggleFavorite(id);
        loadIdeas();
        soundManager.playSparkle();
    };

    const getIngredientById = (id: string) => INGREDIENTS.find(i => i.id === id);

    const formatTimestamp = (timestamp: number) => {
        const date = new Date(timestamp);
        return date.toLocaleDateString() + ' ' + date.toLocaleTimeString();
    };

    if (ideas.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center h-full text-center">
                <BookOpen className="w-24 h-24 text-muted-foreground/30 mb-4" />
                <h2 className="text-2xl font-bold mb-2 text-foreground/70">Your Grimoire is Empty</h2>
                <p className="text-muted-foreground">
                    Visit the Cauldron to brew some magical ideas!
                </p>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-3xl font-bold text-foreground">Your Spellbook</h2>
                    <p className="text-muted-foreground mt-1">
                        {ideas.length} {ideas.length === 1 ? 'idea' : 'ideas'} in your collection
                    </p>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {ideas.map(idea => (
                    <Card
                        key={idea.id}
                        className="bg-gradient-to-br from-amber-50/50 to-orange-50/50 dark:from-amber-950/20 dark:to-orange-950/20 border-2 border-amber-200/50 dark:border-amber-800/50 hover:shadow-lg transition-shadow"
                    >
                        <CardHeader>
                            <div className="flex items-start justify-between">
                                <CardTitle className="text-lg font-bold bg-gradient-to-r from-pink-600 to-rose-600 bg-clip-text text-transparent">
                                    {idea.title}
                                </CardTitle>
                                <Button
                                    variant="ghost"
                                    size="icon"
                                    onClick={() => handleToggleFavorite(idea.id)}
                                    className="flex-shrink-0"
                                >
                                    <Heart
                                        className={`w-5 h-5 ${idea.isFavorite
                                                ? 'fill-red-500 text-red-500'
                                                : 'text-muted-foreground'
                                            }`}
                                    />
                                </Button>
                            </div>
                            <CardDescription className="text-sm line-clamp-2">
                                {idea.description}
                            </CardDescription>
                        </CardHeader>

                        <CardContent className="space-y-3">
                            <div className="space-y-2">
                                <div className="flex justify-between items-center text-xs">
                                    <span className="font-medium">Potion Strength</span>
                                    <span className="font-bold text-pink-600 dark:text-pink-400">
                                        {idea.strength}%
                                    </span>
                                </div>
                                <Progress value={idea.strength} className="h-1.5" />
                            </div>

                            <div className="flex flex-wrap gap-1.5">
                                {idea.ingredients.map(id => {
                                    const ingredient = getIngredientById(id);
                                    return ingredient ? (
                                        <div
                                            key={id}
                                            className={`
                        px-2 py-1 rounded-full text-xs font-medium text-white
                        bg-gradient-to-r ${ingredient.color}
                      `}
                                        >
                                            {ingredient.icon} {ingredient.name}
                                        </div>
                                    ) : null;
                                })}
                            </div>

                            <div className="text-xs text-muted-foreground pt-2 border-t">
                                Brewed: {formatTimestamp(idea.timestamp)}
                            </div>
                        </CardContent>

                        <CardFooter>
                            <Button
                                variant="destructive"
                                size="sm"
                                onClick={() => handleDelete(idea.id)}
                                className="w-full"
                            >
                                <Trash2 className="w-4 h-4 mr-2" />
                                Remove
                            </Button>
                        </CardFooter>
                    </Card>
                ))}
            </div>

            <div className="mt-8 p-6 rounded-xl bg-gradient-to-r from-slate-100/50 to-slate-200/50 dark:from-slate-800/50 dark:to-slate-900/50 border border-slate-300/50 dark:border-slate-700/50">
                <h3 className="text-lg font-semibold mb-2 text-foreground">History of Brews</h3>
                <p className="text-sm text-muted-foreground">
                    Total ideas generated: {ideas.length}
                </p>
                <p className="text-sm text-muted-foreground">
                    Favorite ideas: {ideas.filter(i => i.isFavorite).length}
                </p>
                <p className="text-sm text-muted-foreground">
                    Average potion strength: {ideas.length > 0 ? Math.round(ideas.reduce((sum, i) => sum + i.strength, 0) / ideas.length) : 0}%
                </p>
            </div>
        </div>
    );
}
