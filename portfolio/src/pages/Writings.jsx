export default function Writings() {
  return (
    <div className="max-w-5xl mx-auto px-6">

      <h1 className="text-5xl font-bold">
        Writings
      </h1>

      <p className="mt-4 text-slate-400 mb-14">
        I love reading. Random wikipedia pages about historical events and
        famous personalities. Biographies and life stories of people who 
        lived an impactful life. <b>Steve Jobs</b> by <i>Walter Isaacson</i> is
        my favorite. 
        <br></br>
        My blogs are influenced by the movies I watch, the books I read, the 
        conversations I have and the experiences I go through.
        Through my writings, I try to share my 
        opinion and a different perspective.
        <br></br>
        My writings are published on 
        <a
          href="https://medium.com/@rks746"
          target="_blank"
          className="text-blue-400 hover:text-blue-300"
        >
          <b> Medium </b>
        </a>
      </p>

      <div className="space-y-8">

        <article className="rounded-2xl border border-slate-800 bg-slate-900 p-8 hover:border-blue-500 transition">

          <p className="text-sm text-blue-400">
            7 min read
          </p>

          <h2 className="text-2xl font-bold mt-2">
            The Conversation
          </h2>

          <p className="mt-4 text-slate-400">
            Two CS Majors Debate Humanity’s Next Big Leap
          </p>

          <a
            href="https://medium.com/@rks746/the-conversation-8493dba820d3"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block mt-6 text-blue-400 hover:text-blue-300 hover:underline"
          >
            Read Article →
          </a>

        </article>

        <article className="rounded-2xl border border-slate-800 bg-slate-900 p-8 hover:border-blue-500 transition">

          <p className="text-sm text-blue-400">
            9 min read
          </p>

          <h2 className="text-2xl font-bold mt-2">
            Why Wings of Fire Hits Harder as an Adult
          </h2>

          <p className="mt-4 text-slate-400">
            A reflection on why A.P.J. Abdul Kalam's journey feels different 
            when you return to it years later.
          </p>

          <a
            href="https://medium.com/@rks746/why-wings-of-fire-hits-harder-as-an-adult-d6cd387b51d5"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block mt-6 text-blue-400 hover:text-blue-300 hover:underline"
          >
            Read Article →
          </a>

        </article>

        <article className="rounded-2xl border border-slate-800 bg-slate-900 p-8 hover:border-blue-500 transition">

          <p className="text-sm text-blue-400">
            5 min read
          </p>

          <h2 className="text-2xl font-bold mt-2">
            The Maverick
          </h2>

          <p className="mt-4 text-slate-400">
            What makes someone willing to go against the crowd?
            Is being a maverick as glamorous as it sounds?
          </p>

          <a
            href="https://medium.com/@rks746/the-maverick-d7d289e78c24"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block mt-6 text-blue-400 hover:text-blue-300 hover:underline"
          >
            Read Article →
          </a>

        </article>

        <article className="rounded-2xl border border-slate-800 bg-slate-900 p-8 hover:border-blue-500 transition">

          <h2 className="text-2xl font-bold mt-2">
            <a
            href="https://medium.com/@rks746"
            target="_blank"
            className="text-blue-400 hover:text-blue-300 hover:underline"
            >
              More writings on Medium →
            </a>
          </h2>

        </article>

      </div>

    </div>
  );
}