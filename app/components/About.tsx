import TechMarquee from "./TechMarquee";

export default function About() {
  return (
    <section id="sobre" className="border-t border-border">
      <div className="container-page flex flex-wrap gap-x-12 gap-y-8 pt-20 pb-16">
        <h2 className="flex-[1_1_280px] text-[40px] leading-[1.1] font-bold">Sobre mim</h2>
        <p className="min-w-0 flex-[2_1_480px] text-xl leading-[1.6] text-muted">
          Graduando em Engenharia de Software pela FUCAPI com foco em Desenvolvimento Full Stack
          com as linguagens principais como Python, Java e JavaScript/TypeScript, criando soluções
          escaláveis e com boas práticas de desenvolvimento.
        </p>
      </div>
      <TechMarquee />
    </section>
  );
}
