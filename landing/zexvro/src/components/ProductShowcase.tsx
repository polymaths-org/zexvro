import { useState, type ReactNode } from 'react';
import { ContainerScroll } from './ui/container-scroll-animation';

/**
 * Product showcase — the real workspace dashboard revealed on a 3D screen
 * that settles flat as it scrolls in.
 */
export function ProductShowcase({ titleComponent, ready = true }: { titleComponent: ReactNode; ready?: boolean }) {
  const [imgError, setImgError] = useState(false);

  return (
    <ContainerScroll titleComponent={titleComponent} ready={ready}>
      <figure id="platform" aria-label="ZEXVRO workspace preview" className="h-full w-full scroll-mt-28">
        {imgError ? (
          <div className="h-full w-full flex items-center justify-center bg-zinc-900 text-sm text-white/40 font-medium">
            Dashboard preview unavailable
          </div>
        ) : (
          <img
            src="/Dashboard.png"
            alt="ZEXVRO workspace dashboard — projects, services, team, credits and funding wallet"
            width={1919}
            height={1079}
            decoding="async"
            loading="eager"
            fetchPriority="high"
            draggable={false}
            className="block h-full w-full object-contain"
            onError={() => setImgError(true)}
          />
        )}
      </figure>
    </ContainerScroll>
  );
}
