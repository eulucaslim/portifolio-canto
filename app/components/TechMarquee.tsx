import { techIcons, type TechName } from "../data/techIcons";
import styles from "./TechMarquee.module.css";

const techs: TechName[] = [
  "React",
  "Next.js",
  "FastAPI",
  "Django",
  "Java",
  "Spring Boot",
  "Docker",
  "Kubernetes",
  "Google Cloud",
  "Google ADK",
];

// A animação anda metade da faixa. Com duas cópias em cada metade, ela não
// deixa buraco nem em telas bem largas.
const COPIES = 4;

export default function TechMarquee() {
  return (
    <div
      role="region"
      aria-label="Tecnologias que uso"
      className={`${styles.marquee} overflow-hidden border-t border-border py-7`}
    >
      <div className={`${styles.row} flex w-max`}>
        {Array.from({ length: COPIES }, (_, copy) => (
          <ul key={copy} aria-hidden={copy > 0} className="flex flex-none gap-16 pr-16">
            {techs.map((tech) => (
              <li
                key={tech}
                className="flex flex-none items-center gap-3 text-lg font-bold whitespace-nowrap"
              >
                <svg aria-hidden="true" width="30" height="30" viewBox="0 0 24 24" fill="currentColor">
                  <path d={techIcons[tech]} />
                </svg>
                {tech}
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
