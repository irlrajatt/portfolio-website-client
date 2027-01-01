'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  Maximize,
  Minimize,
  Clock,
  AlertCircle,
} from 'lucide-react';
import { formatTime, parseEmbedUrl, cn } from '@/lib/helpers';
import { Badge } from '@/components/Badge';
import type { ProjectVideoKind } from '@/content/types';

interface VideoPlayerProps {
  src: string;
  kind: ProjectVideoKind;
  poster?: string;
  title: string;
  expectedLocalPath: string;
  orientation?: 'vertical' | 'landscape';
  mimeType?: 'video/mp4' | 'video/webm';
  captionsSrc?: string;
}

const SPEEDS = [0.5, 0.75, 1, 1.25, 1.5, 2];

export function VideoPlayer({
  src,
  kind,
  poster,
  title,
  expectedLocalPath,
  orientation = 'landscape',
  mimeType = 'video/mp4',
  captionsSrc,
}: VideoPlayerProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const [inView, setInView] = useState(false);
  const [embedLoaded, setEmbedLoaded] = useState(false);
  const [metadataLoaded, setMetadataLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(1);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [buffered, setBuffered] = useState(0);
  const [speed, setSpeed] = useState(1);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const isVertical = orientation === 'vertical';

  useEffect(() => {
    const el = containerRef.current;
    if (!el || kind !== 'file') return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { rootMargin: '200px 0px' },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [kind]);

  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(document.fullscreenElement === containerRef.current);
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  if (kind === 'pending' || !src.trim()) {
    return (
      <div
        className="relative aspect-video w-full overflow-hidden rounded-[16px] border border-line bg-surface flex flex-col items-center justify-center p-6 text-center"
        role="region"
        aria-label={`${title} video awaiting upload`}
      >
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 60% 55% at 50% 45%, rgba(124,58,237,0.14), transparent 72%)',
          }}
          aria-hidden="true"
        />
        <div className="relative z-10 flex flex-col items-center max-w-lg">
          <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full border border-line bg-card text-brand-soft">
            <Clock className="h-6 w-6" aria-hidden="true" />
          </div>
          <Badge variant="pending" className="mb-3">
            Video Source Pending
          </Badge>
          <p className="text-base font-medium text-text">
            No video file or embed URL has been added for this project yet.
          </p>
          <p className="mt-2 text-sm text-muted">
            When ready, place the video at{' '}
            <code className="font-mono text-xs text-brand-soft break-all">
              public{expectedLocalPath}
            </code>{' '}
            and update{' '}
            <code className="font-mono text-xs text-brand-soft">
              content/projects.ts
            </code>
            .
          </p>
        </div>
      </div>
    );
  }

  if (kind === 'embed') {
    const embedUrl = parseEmbedUrl(src);
    return (
      <div
        className="relative aspect-video w-full overflow-hidden rounded-[16px] border border-line bg-card shadow-cinematic"
        role="region"
        aria-label={`${title} video player`}
      >
        {!embedLoaded ? (
          <>
            {poster ? (
              <Image
                src={poster}
                alt={`${title} poster`}
                fill
                sizes="(max-width: 1200px) 100vw, 1200px"
                className="object-cover"
              />
            ) : (
              <div className="absolute inset-0 bg-purpleDeep/60" aria-hidden="true" />
            )}
            <div className="absolute inset-0 bg-bg/45" aria-hidden="true" />
            <button
              type="button"
              onClick={() => setEmbedLoaded(true)}
              aria-label={`Play ${title}`}
              className="group absolute inset-0 flex flex-col items-center justify-center gap-3 text-text"
            >
              <span className="flex h-20 w-20 items-center justify-center rounded-full border border-brand-soft/60 bg-bg/85 shadow-cinematic transition-transform duration-200 group-hover:scale-105">
                <Play className="h-8 w-8 fill-text translate-x-0.5" aria-hidden="true" />
              </span>
              <span className="mono-label rounded-[10px] border border-line bg-bg/85 px-3 py-1.5 text-brand-soft">
                Click to load video
              </span>
            </button>
          </>
        ) : (
          <iframe
            src={embedUrl}
            title={title}
            loading="lazy"
            allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
            allowFullScreen
            className="h-full w-full border-0"
          />
        )}
      </div>
    );
  }

  if (hasError) {
    return (
      <div
        className="relative aspect-video w-full overflow-hidden rounded-[16px] border border-line bg-card flex flex-col items-center justify-center p-6 text-center"
        role="alert"
      >
        <AlertCircle className="h-9 w-9 text-brand-soft mb-3" aria-hidden="true" />
        <p className="text-base font-semibold text-text">
          This video could not be loaded
        </p>
        <p className="mt-2 text-sm text-muted max-w-md">
          Expected file at{' '}
          <code className="font-mono text-xs text-brand-soft break-all">
            public{expectedLocalPath}
          </code>
          . Verify the file exists and uses MP4 (H.264) or WebM format.
        </p>
      </div>
    );
  }

  const togglePlay = async () => {
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      try {
        await vid.play();
      } catch {
        setIsPlaying(false);
      }
    } else {
      vid.pause();
    }
  };

  const toggleMute = () => {
    const vid = videoRef.current;
    if (!vid) return;
    const next = !vid.muted;
    vid.muted = next;
    setIsMuted(next);
    if (!next && vid.volume === 0) {
      vid.volume = 0.7;
      setVolume(0.7);
    }
  };

  const handleVolumeChange = (val: number) => {
    const vid = videoRef.current;
    if (!vid) return;
    const clamped = Math.max(0, Math.min(1, val));
    vid.volume = clamped;
    vid.muted = clamped === 0;
    setVolume(clamped);
    setIsMuted(clamped === 0);
  };

  const handleSeek = (val: number) => {
    const vid = videoRef.current;
    if (!vid || !Number.isFinite(duration) || duration <= 0) return;
    const next = Math.max(0, Math.min(duration, val));
    vid.currentTime = next;
    setCurrentTime(next);
  };

  const handleSpeedChange = (nextSpeed: number) => {
    const vid = videoRef.current;
    if (!vid) return;
    vid.playbackRate = nextSpeed;
    setSpeed(nextSpeed);
  };

  const toggleFullscreen = async () => {
    const el = containerRef.current;
    if (!el) return;
    if (document.fullscreenElement === el) {
      await document.exitFullscreen();
    } else {
      await el.requestFullscreen?.();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement;
    if (target.tagName === 'SELECT') return;
    if (e.key === ' ' || e.key === 'k' || e.key === 'K') {
      e.preventDefault();
      void togglePlay();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      handleSeek(currentTime + 5);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      handleSeek(currentTime - 5);
    } else if (e.key === 'm' || e.key === 'M') {
      e.preventDefault();
      toggleMute();
    }
  };

  const progressPercent = duration > 0 ? (currentTime / duration) * 100 : 0;
  const bufferedPercent = duration > 0 ? (buffered / duration) * 100 : 0;

  return (
    <div
      ref={containerRef}
      tabIndex={0}
      onKeyDown={handleKeyDown}
      role="region"
      aria-label={`${title} video player`}
      className={cn(
        'relative mx-auto overflow-hidden rounded-[16px] border border-line bg-bg shadow-cinematic',
        isVertical
          ? 'aspect-[9/16] w-full max-w-[400px]'
          : 'aspect-video w-full',
      )}
    >
      {!metadataLoaded && inView && (
        <div
          className="absolute inset-0 z-10 pointer-events-none animate-pulse bg-purpleDeep/40"
          aria-hidden="true"
        />
      )}

      {inView && (
        <video
          ref={videoRef}
          poster={poster}
          preload="metadata"
          playsInline
          aria-label={title}
          className="h-full w-full object-contain bg-bg"
          onClick={() => void togglePlay()}
          onLoadedMetadata={(e) => {
            setDuration(e.currentTarget.duration || 0);
            setMetadataLoaded(true);
          }}
          onTimeUpdate={(e) => {
            const vid = e.currentTarget;
            setCurrentTime(vid.currentTime);
            if (vid.buffered.length > 0) {
              setBuffered(vid.buffered.end(vid.buffered.length - 1));
            }
          }}
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
          onEnded={() => setIsPlaying(false)}
          onError={() => setHasError(true)}
        >
          <source src={src} type={mimeType} />
          {captionsSrc && (
            <track kind="captions" src={captionsSrc} srcLang="en" label="English captions" default />
          )}
        </video>
      )}

      {!isPlaying && (
        <button
          type="button"
          onClick={() => void togglePlay()}
          aria-label={`Play ${title}`}
          className="absolute inset-0 z-20 flex items-center justify-center bg-bg/25"
        >
          <span className="flex h-20 w-20 items-center justify-center rounded-full border border-brand-soft/60 bg-bg/85 shadow-cinematic transition-transform duration-200 hover:scale-105">
            <Play className="h-8 w-8 fill-text translate-x-0.5" aria-hidden="true" />
          </span>
        </button>
      )}

      <div className="absolute inset-x-0 bottom-0 z-30 bg-gradient-to-t from-bg/95 via-bg/80 to-transparent px-3 sm:px-4 pb-3 pt-8">
        <div className="relative flex h-5 items-center mb-2">
          <div className="absolute inset-x-0 h-1.5 rounded-full bg-text/15 overflow-hidden">
            <div className="h-full bg-brand-soft/35" style={{ width: `${bufferedPercent}%` }} />
            <div className="absolute inset-y-0 left-0 bg-brand-bright" style={{ width: `${progressPercent}%` }} />
          </div>
          <input
            type="range"
            min={0}
            max={duration || 0}
            step={0.1}
            value={currentTime}
            aria-label="Seek video"
            onChange={(e) => handleSeek(Number(e.target.value))}
            className="relative z-10 h-5 w-full cursor-pointer opacity-0"
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => void togglePlay()}
              aria-label={isPlaying ? 'Pause video' : 'Play video'}
              className="inline-flex h-9 w-9 items-center justify-center rounded-[10px] border border-line bg-card/90 text-text hover:border-brand-bright/60 transition-colors"
            >
              {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4 translate-x-0.5" />}
            </button>

            <button
              type="button"
              onClick={toggleMute}
              aria-label={isMuted ? 'Unmute video' : 'Mute video'}
              className="inline-flex h-9 w-9 items-center justify-center rounded-[10px] border border-line bg-card/90 text-text hover:border-brand-bright/60 transition-colors"
            >
              {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
            </button>

            {!isVertical && (
              <input
                type="range"
                min={0}
                max={1}
                step={0.05}
                value={isMuted ? 0 : volume}
                aria-label="Volume"
                onChange={(e) => handleVolumeChange(Number(e.target.value))}
                className="hidden sm:block w-20 accent-brand-bright cursor-pointer"
              />
            )}

            <span className="font-mono text-[11px] sm:text-xs text-muted tabular-nums">
              {formatTime(currentTime)} / {formatTime(duration)}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <select
              value={speed}
              onChange={(e) => handleSpeedChange(Number(e.target.value))}
              aria-label="Playback speed"
              className="h-9 rounded-[10px] border border-line bg-card/90 px-2 font-mono text-xs text-text cursor-pointer"
            >
              {SPEEDS.map((s) => (
                <option key={s} value={s} className="bg-card text-text">
                  {s}x
                </option>
              ))}
            </select>

            <button
              type="button"
              onClick={() => void toggleFullscreen()}
              aria-label={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
              className="inline-flex h-9 w-9 items-center justify-center rounded-[10px] border border-line bg-card/90 text-text hover:border-brand-bright/60 transition-colors"
            >
              {isFullscreen ? <Minimize className="h-4 w-4" /> : <Maximize className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
