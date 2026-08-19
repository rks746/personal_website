export default function Education() {
  return (
    <div className="max-w-5xl mx-auto px-6">

      <h1 className="text-5xl font-bold mb-4">
        Education
      </h1>

      <p className="text-slate-400 mb-16">
          My academic journey and some highlights
      </p>

      {/* College */}

      <div className="mb-14 rounded-2xl border border-slate-800 bg-slate-900 p-8">

        <p className="text-blue-400 font-semibold">
          2023 — 2027
        </p>

        <h2 className="text-3xl font-bold mt-2">
          Mahindra University
        </h2>

        <p className="text-slate-300 mt-2">
          B.Tech in Computer Science and Engineering
        </p>

        <p className="mt-6 text-slate-400 leading-8">
          Studying computer science while exploring AI, software engineering and
          the systems that connect them. Outside coursework, I've spent much of
          my time building projects, writing and participating in hackathons 
          (never won any though).
        </p>

      </div>

      {/* Coursework */}

      <div className="mb-14">

        <h2 className="text-3xl font-bold mb-6">
          Relevant Coursework
        </h2>

        <div className="flex flex-wrap gap-3">

          {[
            "Machine Learning",
            "Deep Learning",
            "Natural Language Processing",
            "Reinforcement Learning",
            "Software Engineering",
            "DBMS",
            "OOP",
            "Operating Systems",
            "Computer Networks",
            "Data Structures and Algorithms",
          ].map((course) => (

            <span
              key={course}
              className="rounded-full border border-slate-800 bg-slate-900 px-4 py-2"
            >
              {course}
            </span>

          ))}

        </div>

      </div>

      {/* Achievements */}

      <div className="rounded-2xl border border-slate-800 bg-slate-900 p-8">

        <h2 className="text-3xl font-bold">
          Highlights
        </h2>

        <ul className="mt-6 space-y-4 text-slate-400">

          <li>• JEE Main 2023 Percentile - <b><i>94.48</i></b> </li>

          <li>• Received Academic Scholarship for Academic Year 2023-24 </li>

          <li>• CGPA of <b><i>8.13</i></b> across 6 semesters (highest SGPA being <b><i>8.80</i></b>) </li>

          <li>• <b>Logistics Head</b> at the Entrepreneurship & Innovation Cell (EIC)</li>

          <li>• <b>Vice Captain</b> of Turquoise House in school</li>

        </ul>

      </div>

    </div>
  );
}