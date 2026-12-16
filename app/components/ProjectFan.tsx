"use client";

import Image from "next/image";
import {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type CSSProperties,
  type TouchEvent,
} from "react";
import type { Project } from "../data/projects";
import { prefersReducedMotion, subscribeReducedMotion } from "../lib/motion";
import Icon from "./Icon";
import IconButton from "./IconButton";
import ProjectDetails from "./ProjectDetails";
import styles from "./ProjectFan.module.css";

const AUTOPLAY_MS = 3800;
const SWIPE_PX = 40;

export default function ProjectFan({ projects }: { projects: Project[] }) {
  const [current, setCurrent] = useState(0);
  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const reduceMotion = useSyncExternalStore(
    subscribeReducedMotion,
    prefersReducedMotion,
    () => true,
  );
  const touchStartX = useRef<number | null>(null);
  const currentCardRef = useRef<HTMLButtonElement>(null);

  const count = projects.length;
  const autoplay = !open && !hovered && !focused && !reduceMotion;

  useEffect(() => {
    if (!autoplay) return;
    // Recomeça a cada troca, para não avançar logo depois de um clique.
    const timer = setTimeout(() => setCurrent((current + 1) % count), AUTOPLAY_MS);
    return () => clearTimeout(timer);
  }, [autoplay, count, current]);

  function step(delta: number) {
    setOpen(false);
    setCurrent((index) => (index + delta + count) % count);
  }

  function closeDetails() {
    setOpen(false);
    // Espera o React reativar os cards antes de devolver o foco.
    requestAnimationFrame(() => currentCardRef.current?.focus({ preventScroll: true }));
  }

  function handleTouchEnd(event: TouchEvent) {
    const startX = touchStartX.current;
    touchStartX.current = null;
    if (open || startX === null) return;
    const distance = event.changedTouches[0].clientX - startX;
    if (Math.abs(distance) > SWIPE_PX) step(distance < 0 ? 1 : -1);
  }

  return (
    <>
      <div className={styles.wrap}>
        <div
          className={`${styles.fan} ${open ? styles.isOpen : ""}`}
          onPointerEnter={(event) => event.pointerType === "mouse" && setHovered(true)}
          onPointerLeave={() => setHovered(false)}
          onFocus={(event) => setFocused(event.target.matches(":focus-visible"))}
          onBlur={() => setFocused(false)}
          onTouchStart={(event) => {
            touchStartX.current = event.touches[0].clientX;
          }}
          onTouchEnd={handleTouchEnd}
        >
          {projects.map((project, index) => {
            // Distância até o card da frente, dando a volta: -1, 0 ou 1.
            let offset = index - current;
            if (offset > count / 2) offset -= count;
            if (offset < -count / 2) offset += count;
            const isCurrent = offset === 0;
            return (
              <button
                key={project.name}
                ref={isCurrent ? currentCardRef : undefined}
                type="button"
                inert={open}
                aria-label={`${isCurrent ? "Abrir" : "Mostrar"} ${project.name}`}
                onClick={() => (isCurrent ? setOpen(true) : setCurrent(index))}
                className={styles.card}
                style={
                  {
                    "--k": offset,
                    "--ak": Math.abs(offset),
                    zIndex: isCurrent ? 3 : 1,
                  } as CSSProperties
                }
              >
                <span
                  className="flex size-full flex-col items-center justify-center gap-7 rounded-[10px]"
                  style={{ background: project.tint }}
                >
                  <Image
                    src={project.logo.src}
                    width={project.logo.width}
                    height={project.logo.height}
                    sizes="170px"
                    alt=""
                    draggable={false}
                    className={styles.logo}
                  />
                  <span className="font-mono text-[11px] tracking-[0.1em] text-[#3a3a3a] uppercase">
                    {project.name}
                  </span>
                </span>
              </button>
            );
          })}
          {open && <ProjectDetails project={projects[current]} onClose={closeDetails} />}
        </div>
      </div>
      <div className="mt-4 flex items-center justify-end gap-2">
        <IconButton aria-label="Projeto anterior" onClick={() => step(-1)}>
          <Icon name="arrowLeft" />
        </IconButton>
        <IconButton aria-label="Próximo projeto" onClick={() => step(1)}>
          <Icon name="arrowRight" />
        </IconButton>
      </div>
    </>
  );
}
