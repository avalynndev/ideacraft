'use client';

import * as React from 'react';
import { cn } from '@/lib/utils';

interface ProgressProps extends React.HTMLAttributes<HTMLDivElement> {
    value?: number;
}

export function Progress({ className, value = 0, ...props }: ProgressProps) {
    const percentValue = Math.min(Math.max(value, 0), 100);

    return (
        <div
            className={cn(
                'relative h-4 w-full overflow-hidden rounded-full bg-secondary',
                className
            )}
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={percentValue}
            {...props}
        >
            <div
                className="h-full flex-1 bg-gradient-to-r from-pink-500 to-rose-500 transition-all duration-300"
                style={{ width: `${percentValue}%` }}
            />
        </div>
    );
}
