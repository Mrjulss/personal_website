"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

/** Wait a moment before reacting, so brushing past the list changes nothing. */
const PAUSE = 140;

const SIZES = "(max-width: 768px) 100vw, 54vw";

interface Layer {
  id: number;
  src: string;
  out: boolean;
}

/**
 * Photos sliding over one another. Each call to show() puts a new layer on top,
 * so a photo always slides in, also when it was visible a moment ago. Layers
 * are dropped once they are covered or have slid out.
 */
export function usePhotoStack() {
  const [layers, setLayers] = useState<Layer[]>([]);
  const id = useRef(0);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  const show = useCallback((src?: string) => {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      const next = ++id.current;
      setLayers((now) => {
        if (!src) return now.map((l) => ({ ...l, out: true }));
        const top = now.at(-1);
        if (top?.src === src && !top.out) return now;
        return [...now.slice(-5), { id: next, src, out: false }];
      });
    }, PAUSE);
  }, []);

  const settle = useCallback((done: number) => {
    setLayers((now) => {
      const i = now.findIndex((l) => l.id === done);
      if (i === -1) return now;
      return now[i].out ? now.filter((l) => l.id !== done) : now.slice(i);
    });
  }, []);

  return { layers, show, settle };
}

export function PhotoStack({
  photos,
  layers,
  settle,
}: {
  photos: string[];
  layers: Layer[];
  settle: (id: number) => void;
}) {
  return (
    <div aria-hidden="true">
      {/* Loaded ahead of time, so nothing is missing when a photo slides in */}
      {photos.map((src) => (
        <Image
          key={src}
          src={src}
          alt=""
          fill
          sizes={SIZES}
          loading="eager"
          fetchPriority="low"
          className="invisible object-cover"
        />
      ))}
      {layers.map((layer) => (
        <Image
          key={layer.id}
          src={layer.src}
          alt=""
          fill
          sizes={SIZES}
          loading="eager"
          decoding="sync"
          onTransitionEnd={() => settle(layer.id)}
          className={`photo-layer object-cover ${layer.out ? "is-out" : ""}`}
        />
      ))}
    </div>
  );
}
