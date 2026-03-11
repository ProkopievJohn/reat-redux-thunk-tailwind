import type { Example } from './types'

type ExampleCardProps = {
  example: Example
}

function ExampleCard({ example }: ExampleCardProps) {
  return (
    <article className="rounded-2xl bg-white p-6 shadow-sm">
      <div className="flex flex-col gap-3 border-b border-slate-200 pb-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
            {example.category}
          </p>
          <h2 className="mt-1 text-2xl font-semibold">{example.title}</h2>
        </div>
        <span className="w-fit rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
          Typical interview task
        </span>
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-[1.1fr_1.4fr]">
        <div className="space-y-3 rounded-xl border border-slate-200 bg-slate-50 p-4">
          <div>
            <h3 className="text-sm font-semibold text-slate-900">Problem</h3>
            <p className="mt-1 text-sm leading-6 text-slate-600">{example.prompt}</p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-slate-900">What it tests</h3>
            <p className="mt-1 text-sm leading-6 text-slate-600">{example.explanation}</p>
          </div>
        </div>

        <div className="overflow-hidden rounded-xl border border-slate-900 bg-slate-950">
          <div className="border-b border-slate-800 px-4 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
            Solution
          </div>
          <pre className="overflow-x-auto p-4 text-sm leading-6 text-slate-100">
            <code>{example.solution}</code>
          </pre>
        </div>
      </div>
      {example.Demo && <example.Demo />}
    </article>
  )
}

export default ExampleCard