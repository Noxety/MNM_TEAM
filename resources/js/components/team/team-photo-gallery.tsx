import { useState } from 'react';
import { Camera } from 'lucide-react';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogTitle,
} from '@/components/ui/dialog';
import type { TeamMemberPhoto } from '@/types';

export function TeamPhotoGallery({ photos }: { photos: TeamMemberPhoto[] }) {
    const [activeIndex, setActiveIndex] = useState<number | null>(null);
    const active = activeIndex === null ? null : photos[activeIndex];

    if (photos.length === 0) {
        return null;
    }

    return (
        <section className="border-t border-white/8 pt-10">
            <div className="flex items-end justify-between gap-4">
                <div>
                    <p className="font-mono text-[9px] tracking-[0.2em] text-blame-lime/60 uppercase">
                        Exhibit B
                    </p>
                    <h2 className="mt-2 text-2xl font-bold tracking-[-0.035em] text-white sm:text-3xl">
                        Photographic evidence
                    </h2>
                </div>
                <span className="hidden items-center gap-2 font-mono text-[8px] tracking-[0.14em] text-white/25 uppercase sm:flex">
                    <Camera className="size-3" />
                    {photos.length}{' '}
                    {photos.length === 1 ? 'exhibit' : 'exhibits'}
                </span>
            </div>

            <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {photos.map((photo, index) => (
                    <button
                        key={photo.id}
                        type="button"
                        onClick={() => setActiveIndex(index)}
                        className="group relative overflow-hidden rounded-2xl border border-white/9 bg-blame-panel text-left outline-none focus-visible:ring-2 focus-visible:ring-blame-lime/60"
                    >
                        <div className="aspect-[4/3] overflow-hidden">
                            <img
                                src={photo.image_url}
                                alt={
                                    photo.caption ??
                                    `Gallery photo ${index + 1}`
                                }
                                loading="lazy"
                                decoding="async"
                                className="size-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                            />
                        </div>
                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4">
                            <p className="line-clamp-2 text-xs leading-5 text-white/75">
                                {photo.caption ??
                                    'Caption pending legal review.'}
                            </p>
                            <span className="font-mono text-[8px] text-white/35">
                                {String(index + 1).padStart(2, '0')}
                            </span>
                        </div>
                    </button>
                ))}
            </div>

            <Dialog
                open={active !== null}
                onOpenChange={(open) => {
                    if (!open) {
                        setActiveIndex(null);
                    }
                }}
            >
                <DialogContent className="max-w-4xl border-white/10 bg-blame-void p-3 text-white sm:p-4">
                    {active && (
                        <>
                            <DialogTitle className="sr-only">
                                {active.caption ?? 'Team gallery image'}
                            </DialogTitle>
                            <DialogDescription className="sr-only">
                                Enlarged team gallery photograph.
                            </DialogDescription>
                            <div className="overflow-hidden rounded-xl">
                                <img
                                    src={active.image_url}
                                    alt={active.caption ?? 'Team gallery image'}
                                    className="max-h-[72vh] w-full object-contain"
                                />
                            </div>
                            <div className="flex items-center justify-between gap-4 px-1 py-1">
                                <p className="text-xs text-white/55">
                                    {active.caption ??
                                        'Caption pending legal review.'}
                                </p>
                                <span className="font-mono text-[8px] tracking-[0.14em] text-white/25 uppercase">
                                    Evidence #{active.id}
                                </span>
                            </div>
                        </>
                    )}
                </DialogContent>
            </Dialog>
        </section>
    );
}
