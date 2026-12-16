import { projects } from "../data/projects";
import ProjectFan from "./ProjectFan";

export default function Projects() {
  return (
    <section id="projetos" className="border-t border-border">
      <div className="container-page py-20">
        <h2 className="mb-8 text-[40px] leading-[1.1] font-bold">Projetos</h2>
        <ProjectFan projects={projects} />
      </div>
    </section>
  );
}
