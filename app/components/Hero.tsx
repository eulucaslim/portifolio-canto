import { site } from "../data/site";
import Icon from "./Icon";
import Portrait from "./Portrait";

export default function Hero() {
  return (
    <section
      id="inicio"
      className="container-page flex flex-wrap items-center gap-14 pt-14 pb-10"
    >
      <div className="flex min-w-0 flex-[1_1_440px] flex-col">
        <p className="flex items-center gap-2.5 font-mono text-[13px] tracking-[0.06em] text-muted uppercase">
          <span aria-hidden="true" className="size-2 shrink-0 bg-foreground" />
          Olá, me chamo {site.name}
        </p>
        <h1 className="mt-6 text-[clamp(min(56px,14.4vw),8vw,104px)] leading-[0.95] font-bold tracking-[-0.035em]">
          Software
          <br />
          Developer.
        </h1>
        <p className="mt-7 max-w-[460px] text-lg leading-[1.6] text-muted">
          Desenvolvimento Full Stack com Python, Java e JavaScript/TypeScript, criando soluções
          escaláveis e com boas práticas de desenvolvimento.
        </p>
        <div className="mt-9 flex flex-wrap items-center gap-7">
          <a
            href="#projetos"
            className="inline-flex min-h-[52px] items-center gap-2.5 rounded-full bg-foreground px-[26px] font-bold text-background transition-opacity hover:opacity-85"
          >
            Ver projetos
            <Icon name="arrowRight" size={16} />
          </a>
          <a
            href="#sobre"
            className="inline-flex min-h-11 items-center font-bold underline decoration-1 underline-offset-[6px] transition-colors hover:text-muted"
          >
            Sobre mim
          </a>
        </div>
        <div className="mt-[72px] flex flex-wrap justify-between gap-x-6 gap-y-2 border-t border-border pt-4 font-mono text-xs tracking-[0.06em] text-muted uppercase">
          <span>Engenharia de Software · FUCAPI</span>
          <span>Manaus, AM</span>
        </div>
      </div>
      <div className="min-w-0 flex-[1_1_400px]">
        <Portrait src="/profile.jpeg" alt={`Foto de ${site.name}`} />
      </div>
    </section>
  );
}
