export default function Home() {
  return (
    <div className="max-w-6xl mx-auto px-6">

      {/* Hero */}

      <section className="min-h-[80vh] flex flex-col justify-center">

        <p className="text-blue-400 font-semibold text-lg">
          Hi, I'm <b><i>RKS</i></b>
        </p>

        <h1 className="mt-3 text-6xl md:text-7xl font-extrabold tracking-tight">
          Rahul Kumar Singh
        </h1>

        <h2 className="mt-5 text-2xl text-slate-300 font-medium">
          Computer Science Undergraduate
        </h2>

        <p className="mt-8 max-w-3xl text-lg text-slate-400 leading-8">
 
          I'm interested in Applied AI, particularly Agentic AI, RAG and backend
          systems. I enjoy building intelligent systems which solve a problem or 
          automate a relevant workflow. I like taking a messy problem, breaking it 
          into smaller pieces, and building something that actually works.
        </p>

        <div className="flex gap-4 mt-10 flex-wrap">

          <button className="border border-slate-700 px-6 py-3 rounded-xl hover:border-white transition">
            <a
              href="https://drive.google.com/drive/folders/1-XaWqPiIFbOtfeu5DVPVpWpSKuCgFW-0?usp=sharing"
              target="_blank"
            >
              View Resume
            </a>
          </button>

        </div>

      </section>

      {/* Skills */}

      <section className="py-20">

        <h2 className="text-3xl font-bold mb-10">
          Tech Stack
        </h2>

        <div className="flex flex-wrap gap-4">

          {[
            "Python",
            "Java",
            "C",
            "FastAPI",
            "Scikit-Learn",
            "TensorFlow",
            "LangChain",
            "LangGraph",
            "SQL",
          ].map((skill) => (

            <span
              key={skill}
              className="px-5 py-2 rounded-full bg-slate-900 border border-slate-800 hover:border-blue-500 transition"
            >
              {skill}
            </span>

          ))}

        </div>

      </section>

      {/* About */}

      <section className="py-20">

        <h2 className="text-3xl font-bold mb-8">
          About
        </h2>

        <p className="text-slate-400 leading-8 text-lg">

          I'm currently pursuing B.Tech in Computer Science at Mahindra
          University. I explored multiple domains like data structures 
          and algorithms (DSA), web development,
          traditional machine learning (ML) and natural language processing 
          (NLP). I'm particularly interested in Applied AI. I enjoy 
          building systems where multiple components interact with each other 
          to solve a problem. 
          My aim is to work in a startup/enterprise and help 
          optimize their product/operations. 
          <br></br>
          I also write blogs on 
          <a
            href="https://medium.com/@rks746"
            target="_blank"
            className="text-blue-400 hover:text-blue-300"
          >
            <b> Medium </b> 
          </a>
           . The blogs range from objective takes on the lives of 
           famous and influential personalities to philosophical 
           discussions on the future of humanity and technology. 
           <br></br>
           I love swimming and playing racquet sports (though not very good at it). 
           <br></br>
           I'm a cinephile with special interest in emotional, hard-hitting 
           films
           (David Fincher and Brad Pitt are the best duo of all time).
        </p>

      </section>

      {/* Contact */}

      <section className="py-20 border-t border-slate-800">

        <h2 className="text-3xl font-bold mb-4">
          Find Me
        </h2>

        <div className="flex flex-wrap gap-4">

          <a
            href="mailto:rahulkumarsingh0746@gmail.com"
            className="px-5 py-3 rounded-xl border border-slate-800 bg-slate-900 hover:border-blue-500 transition"
          >
            Email
          </a>

          <a
            href="https://www.linkedin.com/in/rahul-kumar-singh-352878265/"
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-3 rounded-xl border border-slate-800 bg-slate-900 hover:border-blue-500 transition"
          >
            LinkedIn
          </a>

          <a
            href="https://github.com/rks746"
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-3 rounded-xl border border-slate-800 bg-slate-900 hover:border-blue-500 transition"
          >
            GitHub
          </a>

          <a
            href="https://medium.com/@rks746"
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-3 rounded-xl border border-slate-800 bg-slate-900 hover:border-blue-500 transition"
          >
            Medium
          </a>

          <a
            href="https://www.instagram.com/rks_746"
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-3 rounded-xl border border-slate-800 bg-slate-900 hover:border-blue-500 transition"
          >
            Instagram
          </a>

        </div>

      </section>

    </div>
  );
}