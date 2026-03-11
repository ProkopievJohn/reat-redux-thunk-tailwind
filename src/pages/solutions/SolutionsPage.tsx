import ExampleCard from './ExampleCard'
import { examples } from './examples/index'

function SolutionsPage() {
  return (
    <main className="min-h-screen bg-slate-100 p-6 text-slate-900">
      <div className="mx-auto max-w-5xl space-y-6">
        <section className="rounded-2xl bg-white p-6 shadow-sm">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">
            Interview Practice
          </p>
          <h1 className="mt-2 text-3xl font-bold">Typical coding tasks with solutions</h1>
          <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-600">
            This page collects the kinds of short coding exercises that show up in frontend and
            JavaScript interviews. Each example includes a direct TypeScript solution and the main
            idea an interviewer is usually checking.
          </p>

          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <p className="text-2xl font-bold">{examples.length}</p>
              <p className="text-sm text-slate-600">Solved examples</p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <p className="text-2xl font-bold">TS</p>
              <p className="text-sm text-slate-600">All snippets use TypeScript</p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <p className="text-2xl font-bold">UI + Logic</p>
              <p className="text-sm text-slate-600">Covers data structures and frontend utility code</p>
            </div>
          </div>
        </section>

        <section className="grid gap-4">
          {examples.map((example) => (
            <ExampleCard key={example.title} example={example} />
          ))}
        </section>
      </div>
    </main>
  )
}

export default SolutionsPage