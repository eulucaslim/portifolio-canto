import ThemeToggle from "./ThemeToggle";

const links = [
  { href: "#sobre", label: "Sobre" },
  { href: "#projetos", label: "Projetos" },
  { href: "#experiencia", label: "Experiência" },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-20 border-b border-border bg-background">
      <div className="container-page flex items-center justify-between gap-4 py-4">
        <nav aria-label="Principal" className="flex gap-4 text-[15px] min-[360px]:gap-7">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="inline-flex min-h-11 items-center text-muted transition-colors hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
        </nav>
        <ThemeToggle />
      </div>
    </header>
  );
}
