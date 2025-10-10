'use client';

import { useState } from 'react';
import { INGREDIENTS } from '@/lib/constants';
import { generateIdea, saveIdea } from '@/lib/idea-generator';
import { Idea } from '@/types';
import { soundManager } from '@/lib/sound-manager';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Sparkles, Plus, Wand2 } from 'lucide-react';
import { toast } from 'sonner';

export function CauldronPage() {
    const [droppedIngredients, setDroppedIngredients] = useState<string[]>([]);
    const [isBrewing, setIsBrewing] = useState(false);
    const [generatedIdea, setGeneratedIdea] = useState<Idea | null>(null);
    const [dragOver, setDragOver] = useState(false);

    const handleDragStart = (e: React.DragEvent, ingredientId: string) => {
        e.dataTransfer.setData('ingredientId', ingredientId);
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

        const ingredientId = e.dataTransfer.getData('ingredientId');
        if (ingredientId && !droppedIngredients.includes(ingredientId)) {
            soundManager.playDrop();
            setDroppedIngredients(prev => [...prev, ingredientId]);
            setGeneratedIdea(null);
        }
    };

    const removeIngredient = (ingredientId: string) => {
        setDroppedIngredients(prev => prev.filter(id => id !== ingredientId));
        setGeneratedIdea(null);
    };

    const brewIdea = () => {
        if (droppedIngredients.length < 2) {
            toast.message('Need more ingredients!', {
                description: 'Drop at least 2 ingredients to brew an idea.',
            })
            return;
        }

        setIsBrewing(true);
        soundManager.playBubble();

        setTimeout(() => {
            const idea = generateIdea(droppedIngredients);
            setGeneratedIdea(idea);
            setIsBrewing(false);
            soundManager.playSparkle();
        }, 2000);
    };

    const handleSaveIdea = () => {
        if (generatedIdea) {
            saveIdea(generatedIdea);
            toast.message('Idea saved!', {
                description: 'Added to your Spellbook.',
            });
            soundManager.playSparkle();
        }
    };

    const handleSurpriseBrew = () => {
        const randomCount = Math.floor(Math.random() * 2) + 2;
        const shuffled = [...INGREDIENTS].sort(() => Math.random() - 0.5);
        const selected = shuffled.slice(0, randomCount).map(i => i.id);
        setDroppedIngredients(selected);
        setGeneratedIdea(null);

        setTimeout(() => {
            brewIdea();
        }, 500);
    };

    const getIngredientById = (id: string) => INGREDIENTS.find(i => i.id === id);

    return (
        <div className="flex h-full gap-6">
            <div className="w-64 flex-shrink-0 space-y-3">
                <h2 className="text-xl font-semibold mb-4 text-foreground/80">Concept Ingredients</h2>
                <div className="space-y-2">
                    {INGREDIENTS.map(ingredient => (
                        <div
                            key={ingredient.id}
                            draggable
                            onDragStart={(e) => handleDragStart(e, ingredient.id)}
                            className={`
                p-3 rounded-xl cursor-move
                bg-gradient-to-r ${ingredient.color}
                text-white font-medium
                shadow-lg hover:shadow-xl
                transform hover:scale-105 transition-all duration-200
                flex items-center gap-2
              `}
                        >
                            <span className="text-lg">{ingredient.icon}</span>
                            <span className="text-sm">{ingredient.name}</span>
                        </div>
                    ))}
                </div>
            </div>

            <div className="flex-1 flex flex-col items-center justify-center space-y-6">
                <div
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onDrop={handleDrop}
                    className={`
            relative w-80 h-80 rounded-full
            bg-gradient-to-br from-slate-800/50 to-slate-900/50
            dark:from-slate-900/70 dark:to-black/70
            border-4 ${dragOver ? 'border-pink-400' : 'border-slate-600/50'}
            shadow-2xl
            flex items-center justify-center
            transition-all duration-300
            ${dragOver ? 'scale-105' : 'scale-100'}
            ${isBrewing ? 'animate-pulse' : ''}
          `}
                >
                    <div className="absolute inset-0 rounded-full bg-gradient-to-t from-pink-500/20 to-transparent" />

                    {droppedIngredients.length === 0 && !isBrewing && (
                        <div className="text-center text-muted-foreground p-8">
                            <Plus className="w-12 h-12 mx-auto mb-2 opacity-50" />
                            <p className="text-sm">Drop ingredients here</p>
                        </div>
                    )}

                    {droppedIngredients.length > 0 && !isBrewing && (
                        <div className="flex flex-wrap gap-2 p-8 justify-center">
                            {droppedIngredients.map(id => {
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
                      flex items-center gap-2
                    `}
                                    >
                                        <span>{ingredient.icon}</span>
                                        <span>{ingredient.name}</span>
                                    </div>
                                ) : null;
                            })}
                        </div>
                    )}

                    {isBrewing && (
                        <div className="text-center">
                            <Sparkles className="w-16 h-16 mx-auto mb-4 animate-spin text-pink-400" />
                            <p className="text-lg font-medium text-foreground">Crafting your idea...</p>
                        </div>
                    )}
                </div>

                <div className="flex gap-3">
                    <Button
                        onClick={brewIdea}
                        disabled={droppedIngredients.length < 2 || isBrewing}
                        size="lg"
                        className="bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 text-white font-semibold shadow-lg"
                    >
                        <Wand2 className="w-5 h-5 mr-2" />
                        Brew Idea
                    </Button>

                    <Button
                        onClick={handleSurpriseBrew}
                        disabled={isBrewing}
                        size="lg"
                        variant="outline"
                        className="font-semibold"
                    >
                        <Sparkles className="w-5 h-5 mr-2" />
                        Surprise Brew
                    </Button>
                </div>

                {generatedIdea && (
                    <Card className="w-full max-w-2xl mt-6 bg-gradient-to-br from-amber-50/50 to-orange-50/50 dark:from-amber-950/20 dark:to-orange-950/20 border-2 border-amber-200/50 dark:border-amber-800/50 shadow-xl">
                        <CardHeader>
                            <CardTitle className="text-2xl font-bold bg-gradient-to-r from-pink-600 to-rose-600 bg-clip-text text-transparent">
                                {generatedIdea.title}
                            </CardTitle>
                            <CardDescription className="text-base">
                                {generatedIdea.description}
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-2">
                                <div className="flex justify-between items-center text-sm">
                                    <span className="font-medium">Potion Strength</span>
                                    <span className="font-bold text-pink-600 dark:text-pink-400">
                                        {generatedIdea.strength}%
                                    </span>
                                </div>
                                <Progress value={generatedIdea.strength} className="h-2" />
                            </div>

                            <div className="flex flex-wrap gap-2 mt-4">
                                {generatedIdea.ingredients.map(id => {
                                    const ingredient = getIngredientById(id);
                                    return ingredient ? (
                                        <div
                                            key={id}
                                            className={`
                        px-3 py-1 rounded-full text-xs font-medium text-white
                        bg-gradient-to-r ${ingredient.color}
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
                                onClick={handleSaveIdea}
                                className="w-full bg-gradient-to-r from-teal-500 to-emerald-500 hover:from-teal-600 hover:to-emerald-600 text-white font-semibold"
                            >
                                Add to Grimoire
                            </Button>
                        </CardFooter>
                    </Card>
                )}
            </div>
        </div>
    );
}
