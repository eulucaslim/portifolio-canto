import { experience } from "../data/experience";

export default function Experience() {
  return (
    <section id="experiencia" className="border-t border-border">
      <div className="container-page flex flex-wrap gap-12 py-20">
        <h2 className="flex-[1_1_280px] text-[40px] leading-[1.1] font-bold">
          Experiência e formação
        </h2>
        <ol className="relative min-w-0 flex-[2_1_520px] before:absolute before:top-3 before:bottom-3 before:left-[7px] before:w-0.5 before:bg-border">
          {experience.map((item) => (
            <li key={item.title} className="relative pb-12 pl-11 last:pb-0">
              <span
                aria-hidden="true"
                className={`absolute top-1 left-0 size-4 rounded-full ${
                  item.current
                    ? "bg-foreground shadow-[0_0_0_5px_var(--border)]"
                    : "border-2 border-foreground bg-background"
                }`}
              />
              <p className="font-mono text-xs leading-6 tracking-[0.06em] text-muted uppercase">
                {item.period}
              </p>
              <h3 className="mt-2 text-[22px] leading-[1.3] font-bold">{item.title}</h3>
              <p className="mt-1 font-bold text-muted">{item.place}</p>
              {item.highlights && (
                <ul className="mt-3 flex list-disc flex-col gap-1.5 pl-[18px] leading-[1.6] text-muted">
                  {item.highlights.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>
              )}
              {item.note && <p className="mt-3 leading-[1.6] text-muted">{item.note}</p>}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
