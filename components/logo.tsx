'use client';

import { cn } from '@/lib/utils';

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  showText?: boolean;
}

export function Logo({ className, size = 'md', showText = true }: LogoProps) {
  const sizes = {
    sm: 'h-6 w-6',
    md: 'h-8 w-8',
    lg: 'h-10 w-10',
  };

  const textSizes = {
    sm: 'text-lg',
    md: 'text-xl',
    lg: 'text-2xl',
  };

  return (
    <div className={cn('flex items-center gap-2', className)}>
      <div className={cn('relative', sizes[size])}>
        <svg
          viewBox="0 0 40 40"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-full w-full"
        >
          <rect
            x="2"
            y="2"
            width="36"
            height="36"
            rx="8"
            className="fill-primary"
          />
          <path
            d="M12 14h16M12 20h10M12 26h14"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            className="stroke-primary-foreground"
          />
          <circle
            cx="28"
            cy="26"
            r="4"
            className="fill-accent"
          />
        </svg>
      </div>
      {showText && (
        <span className={cn('font-bold tracking-tight', textSizes[size])}>
          Fin<span className="text-primary">Flow</span>X
        </span>
      )}
    </div>
  );
}
