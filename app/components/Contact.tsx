import { site } from "../data/site";

const pill =
  "inline-flex min-h-12 items-center rounded-full px-7 font-bold transition-opacity hover:opacity-85";

export default function Contact() {
  return (
    <section id="contato" className="bg-foreground text-background">
      <div className="container-page flex flex-wrap items-end justify-between gap-12 py-24">
        <div className="min-w-0 flex-[1_1_480px]">
          <h2 className="text-[clamp(40px,6vw,72px)] leading-none font-bold tracking-[-0.02em]">
            Vamos conversar?
          </h2>
          {site.email && (
            <p className="mt-6 text-xl leading-[1.6] break-words">
              <a
                href={`mailto:${site.email}`}
                className="underline decoration-1 underline-offset-[6px]"
              >
                {site.email}
              </a>
            </p>
          )}
        </div>
        <div className="flex flex-wrap gap-4">
          {site.resume && (
            <a href={site.resume} download className={`${pill} bg-background text-foreground`}>
              Baixar currículo (PDF)
            </a>
          )}
          <a
            href={site.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className={`${pill} border border-background`}
          >
            LinkedIn
          </a>
        </div>
      </div>
      <footer className="border-t border-muted">
        <p className="container-page py-6 text-sm">© 2026 Lucas Lima · eulucaslim.com.br</p>
      </footer>
    </section>
  );
}
