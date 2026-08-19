export default function ProjectCard({ project }) {
  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6 transition duration-300 hover:-translate-y-2 hover:border-blue-500">

      <h2 className="text-2xl font-bold">
        {project.title}
      </h2>

      <p className="mt-4 text-slate-400 leading-7">
        {project.description}
      </p>

      <div className="flex flex-wrap gap-2 mt-6">

        {project.tech.map((tech) => (
          <span
            key={tech}
            className="rounded-full bg-slate-800 px-3 py-1 text-sm"
          >
            {tech}
          </span>
        ))}

      </div>

      <div className="flex gap-4 mt-8">

        <a
          href={project.github}
          target="_blank"
          className="text-blue-400 hover:text-blue-300"
        >
          GitHub →
        </a>

      </div>

    </div>
  );
}