import { useState } from 'react';
import { Bug } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { TeamMember } from '@/types';

const palettes = [
    ['#1c1609', '#3e3410', '#c8ff3d'],
    ['#140d20', '#2a1b45', '#8b5cf6'],
    ['#071a20', '#0d3440', '#59e6ff'],
    ['#200c13', '#401525', '#ff5c8a'],
    ['#1e1407', '#3a2a0d', '#ffb020'],
] as const;

function paletteFor(seed: string) {
    const hash = Array.from(seed).reduce(
        (total, character) => total + character.charCodeAt(0),
        0,
    );

    return palettes[hash % palettes.length];
}

function initialsFor(name: string) {
    return name
        .split(' ')
        .filter(Boolean)
        .slice(0, 2)
        .map((part) => part[0])
        .join('')
        .toUpperCase();
}

export function MemberPortrait({
    member,
    className,
    imageClassName,
    eager = false,
}: {
    member: Pick<TeamMember, 'name' | 'slug' | 'profile_photo_url'>;
    className?: string;
    imageClassName?: string;
    eager?: boolean;
}) {
    const [failed, setFailed] = useState(false);
    const [background, accent] = paletteFor(member.slug);
    const showImage = Boolean(member.profile_photo_url) && !failed;

    return (
        <div
            className={cn('relative overflow-hidden bg-blame-ink', className)}
            style={{
                background: showImage
                    ? undefined
                    : `radial-gradient(circle at 62% 28%, ${accent}38, transparent 45%), linear-gradient(145deg, ${background}, #07080b 72%)`,
            }}
        >
            {showImage ? (
                <img
                    src={member.profile_photo_url ?? ''}
                    alt={`${member.name}, ${member.slug.replaceAll('-', ' ')}`}
                    loading={eager ? 'eager' : 'lazy'}
                    decoding="async"
                    onError={() => setFailed(true)}
                    className={cn(
                        'size-full object-cover object-center transition-transform duration-700 ease-out',
                        imageClassName,
                    )}
                />
            ) : (
                <div className="absolute inset-0">
                    <div className="fine-grid absolute inset-0 opacity-25" />
                    <div
                        className="absolute -right-14 -bottom-20 size-64 rounded-full opacity-30 blur-3xl"
                        style={{ background: accent }}
                    />
                    <div className="absolute inset-x-0 top-0 flex items-center justify-between p-5 font-mono text-[8px] tracking-[0.18em] text-white/30 uppercase">
                        <span>Portrait unavailable</span>
                        <span>BV-{member.slug.slice(0, 3).toUpperCase()}</span>
                    </div>
                    <div className="absolute inset-0 flex items-center justify-center">
                        <span
                            className="text-[7rem] leading-none font-black tracking-[-0.08em] opacity-80"
                            style={{ color: accent }}
                        >
                            {initialsFor(member.name)}
                        </span>
                    </div>
                    <Bug className="absolute right-8 bottom-8 size-8 text-white/20" />
                    <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/70 to-transparent" />
                </div>
            )}
        </div>
    );
}
