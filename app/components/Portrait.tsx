"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type PointerEvent } from "react";
import { AsciiPortrait } from "../lib/AsciiPortrait";

export default function Portrait({ src, alt }: { src: string; alt: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const portraitRef = useRef<AsciiPortrait | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (!canvasRef.current) return;
    const portrait = new AsciiPortrait(canvasRef.current, src, () => setFailed(true));
    portraitRef.current = portrait;
    return () => {
      portrait.destroy();
      portraitRef.current = null;
    };
  }, [src]);

  function handleMove(event: PointerEvent<HTMLDivElement>) {
    const box = event.currentTarget.getBoundingClientRect();
    portraitRef.current?.move(event.clientX - box.left, event.clientY - box.top);
  }

  return (
    <div
      onPointerMove={handleMove}
      onPointerLeave={() => portraitRef.current?.leave()}
      className="relative aspect-[5/6] overflow-hidden rounded-xl bg-surface shadow-[0_24px_60px_rgba(0,0,0,0.14)]"
    >
      {failed ? (
        <Image src={src} alt={alt} fill sizes="(width >= 960px) 532px, 100vw" className="object-cover" />
      ) : (
        <canvas
          ref={canvasRef}
          role="img"
          aria-label={alt}
          className="absolute inset-0 block size-full font-mono"
        />
      )}
      <noscript>
        {/* eslint-disable-next-line @next/next/no-img-element -- sem JavaScript, o canvas fica vazio */}
        <img src={src} alt="" className="absolute inset-0 size-full object-cover" />
      </noscript>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle,rgba(0,0,0,0.14)_0,rgba(0,0,0,0.14)_0.8px,transparent_1.3px)] bg-size-[4px_4px]"
      />
    </div>
  );
}
