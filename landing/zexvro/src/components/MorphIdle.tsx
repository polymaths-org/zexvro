import { useEffect, useRef, useState } from 'react';
import { useInView, useReducedMotion } from 'motion/react';

/** Keep the smooth video loaded so offscreen pauses never restart the mascot. */
export function MorphIdle() {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const nearby = useInView(containerRef, { margin: '240px', once: true });
  const visible = useInView(containerRef, { amount: 0.05 });
  const reduced = useReducedMotion();
  const [failed, setFailed] = useState(false);
  const [hasFrame, setHasFrame] = useState(false);
  const shouldLoad = nearby && !reduced && !failed;
  const showVideo = shouldLoad && hasFrame;

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    let cancelled = false;
    const syncPlayback = () => {
      if (!shouldLoad || !visible || document.hidden) {
        video.pause();
        return;
      }
      video.muted = true;
      void video.play().catch((error: unknown) => {
        if (cancelled || (error instanceof DOMException && error.name === 'AbortError')) return;
        setFailed(true);
      });
    };
    syncPlayback();
    document.addEventListener('visibilitychange', syncPlayback);
    return () => {
      cancelled = true;
      document.removeEventListener('visibilitychange', syncPlayback);
      video.pause();
    };
  }, [shouldLoad, visible]);

  return (
    <div ref={containerRef} role="img" aria-label="Morph mascot" data-morph-playing={showVideo && visible ? '' : undefined} className="relative h-60 w-60 shrink-0 sm:h-72 sm:w-72">
      <img
        src="/services/morph-idle-still.webp"
        alt=""
        width={384}
        height={384}
        loading="lazy"
        decoding="async"
        draggable={false}
        className={`h-full w-full object-contain ${showVideo ? 'invisible' : ''}`}
      />
      <video
        ref={videoRef}
        src={shouldLoad ? '/services/morph-idle.mp4' : undefined}
        width={384}
        height={384}
        muted
        loop
        playsInline
        disablePictureInPicture
        disableRemotePlayback
        preload="auto"
        aria-hidden
        onLoadedData={() => setHasFrame(true)}
        onEmptied={() => setHasFrame(false)}
        onError={() => setFailed(true)}
        className={`absolute inset-0 h-full w-full object-contain mix-blend-screen ${showVideo ? '' : 'invisible'}`}
      />
    </div>
  );
}
