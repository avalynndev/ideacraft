'use client';

import { useEffect, useState } from 'react';

export function MagicCursor() {
    const [position, setPosition] = useState({ x: 0, y: 0 });
    const [isPointer, setIsPointer] = useState(false);
    const [sparkles, setSparkles] = useState<Array<{ id: number; x: number; y: number }>>([]);

    useEffect(() => {
        let sparkleId = 0;

        const handleMouseMove = (e: MouseEvent) => {
            setPosition({ x: e.clientX, y: e.clientY });

            const target = e.target as HTMLElement;
            setIsPointer(
                target.tagName === 'BUTTON' ||
                target.closest('button') !== null ||
                target.draggable ||
                window.getComputedStyle(target).cursor === 'pointer'
            );

            if (Math.random() > 0.7) {
                const newSparkle = {
                    id: sparkleId++,
                    x: e.clientX,
                    y: e.clientY,
                };
                setSparkles(prev => [...prev, newSparkle]);

                setTimeout(() => {
                    setSparkles(prev => prev.filter(s => s.id !== newSparkle.id));
                }, 1000);
            }
        };

        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, []);

    return (
        <>
            <div
                className="pointer-events-none fixed z-50 mix-blend-difference"
                style={{
                    left: `${position.x}px`,
                    top: `${position.y}px`,
                    transform: 'translate(-50%, -50%)',
                }}
            >
                <div
                    className={`transition-all duration-200 ${isPointer ? 'scale-150' : 'scale-100'
                        }`}
                >
                    <div className="relative">
                        <div className="absolute inset-0 bg-white rounded-full w-3 h-3 blur-sm" />
                        <div className="relative bg-white rounded-full w-3 h-3" />
                    </div>
                </div>
            </div>

            {sparkles.map(sparkle => (
                <div
                    key={sparkle.id}
                    className="pointer-events-none fixed z-40 animate-ping"
                    style={{
                        left: `${sparkle.x}px`,
                        top: `${sparkle.y}px`,
                        transform: 'translate(-50%, -50%)',
                    }}
                >
                    <div className="text-xl">✨</div>
                </div>
            ))}
        </>
    );
}
