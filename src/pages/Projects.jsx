import projects from "../data/projects";
import ProjectCard from "../components/ProjectCard";

export default function Projects() {
  return (
    <div className="max-w-6xl mx-auto px-6">

      <h1 className="text-5xl font-bold mb-12">
        Projects
      </h1>

      <p className="text-slate-400 max-w-3xl mb-12">
        A collection of projects spanning from Agentic AI frameworks like 
        LangChain to Computer Vision libraries like OpenCV.
      </p>

      <div className="grid gap-8 md:grid-cols-2">

        {projects.map((project) => (
          <ProjectCard
            key={project.title}
            project={project}
          />
        ))}

      </div>

    </div>
  );
}