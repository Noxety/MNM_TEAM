import { useEffect, useRef, useState } from 'react';
import type { CSSProperties, HTMLAttributes, ReactNode } from 'react';
import { cn } from '@/lib/utils';

type RevealProps = HTMLAttributes<HTMLDivElement> & {
    children: ReactNode;
    delay?: number;
    once?: boolean;
    style?: CSSProperties;
};

export function Reveal({
    children,
    className,
    delay = 0,
    once = true,
    style,
    ...props
}: RevealProps) {
    const ref = useRef<HTMLDivElement>(null);
    const [revealed, setRevealed] = useState(false);

    useEffect(() => {
        const element = ref.current;

        if (!element) {
            return;
        }

        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            setRevealed(true);
            return;
        }

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setRevealed(true);

                    if (once) {
                        observer.disconnect();
                    }
                } else if (!once) {
                    setRevealed(false);
                }
            },
            { threshold: 0.12, rootMargin: '0px 0px -36px 0px' },
        );

        observer.observe(element);

        return () => observer.disconnect();
    }, [once]);

    return (
        <div
            ref={ref}
            {...props}
            className={cn('reveal', revealed && 'is-revealed', className)}
            style={{ transitionDelay: `${delay}ms`, ...style }}
        >
            {children}
        </div>
    );
}
