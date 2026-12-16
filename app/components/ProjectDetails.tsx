import Image from "next/image";
import { useEffect, useRef } from "react";
import type { Project } from "../data/projects";
import { techIcons } from "../data/techIcons";
import Icon from "./Icon";
import styles from "./ProjectFan.module.css";

type ProjectDetailsProps = {
  project: Project;
  onClose: () => void;
};

export default function ProjectDetails({ project, onClose }: ProjectDetailsProps) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    closeRef.current?.focus({ preventScroll: true });
  }, []);

  return (
    <div
      className={styles.veil}
      onClick={(event) => event.target === event.currentTarget && onClose()}
      onKeyDown={(event) => event.key === "Escape" && onClose()}
    >
      <article
        role="dialog"
        aria-label={project.name}
        className={`${styles.details} m-auto flex w-full max-w-[540px] flex-col overflow-hidden rounded-2xl bg-[#faf8f3] text-[#171717] shadow-[0_30px_80px_rgba(0,0,0,0.25)]`}
      >
        <div className="flex flex-col gap-3.5 px-7 py-6">
          <div className="flex items-center justify-between gap-3">
            <span className="font-mono text-xs tracking-[0.08em] text-[#5c5c5c] uppercase">
              {project.tag}
            </span>
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label="Fechar"
              className="flex size-11 shrink-0 items-center justify-center rounded-full transition-colors hover:bg-black/5 focus-visible:outline-[#171717]"
            >
              <Icon name="close" />
            </button>
          </div>
          <h3 className="text-4xl leading-[1.05] font-bold tracking-[-0.02em]">{project.name}</h3>
          <p className="leading-[1.55] text-[#5c5c5c]">{project.summary}</p>
          <ul className="flex list-disc flex-col gap-1.5 pl-[18px] text-[14.5px] leading-normal text-[#2b2b2b]">
            {project.features.map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>
          <ul aria-label="Tecnologias" className="mt-1 flex flex-wrap gap-4">
            {project.techs.map((tech) => (
              <li key={tech} title={tech}>
                <svg
                  role="img"
                  aria-label={tech}
                  width="26"
                  height="26"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d={techIcons[tech]} />
                </svg>
              </li>
            ))}
          </ul>
        </div>
        <div
          aria-hidden="true"
          className="flex h-40 items-center justify-center"
          style={{ background: project.tint }}
        >
          <Image
            src={project.logo.src}
            width={project.logo.width}
            height={project.logo.height}
            sizes="170px"
            alt=""
            className="h-[110px] w-[150px] object-contain"
          />
        </div>
      </article>
    </div>
  );
}
