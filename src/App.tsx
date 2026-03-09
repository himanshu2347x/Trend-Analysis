import { useState } from 'react'
import './App.css'

type FilterKey = 'daily' | 'weekly' | 'monthly' | 'quarterly'

type TrendItem = {
  id: number
  title: string
  category: string
  period: FilterKey
  value: string
  delta: string
  sentiment: 'Positive' | 'Neutral' | 'Watch'
  summary: string
  source: string
}

const filterOptions: Array<{ key: FilterKey; label: string; accent: string }> = [
  { key: 'daily', label: 'Daily', accent: 'from-amber-300 via-orange-300 to-red-300' },
  { key: 'weekly', label: 'Weekly', accent: 'from-emerald-300 via-lime-300 to-teal-300' },
  { key: 'monthly', label: 'Monthly', accent: 'from-sky-300 via-cyan-300 to-blue-300' },
  { key: 'quarterly', label: 'Quarterly', accent: 'from-rose-300 via-pink-300 to-orange-300' },
]

const trendData: TrendItem[] = [
  {
    id: 1,
    title: 'User activation rate is climbing steadily',
    category: 'Acquisition',
    period: 'daily',
    value: '68.4%',
    delta: '+4.2%',
    sentiment: 'Positive',
    summary:
      'New signups are completing onboarding faster after the streamlined welcome flow went live.',
    source: 'API / onboarding_metrics',
  },
  {
    id: 2,
    title: 'Support backlog cooled after self-serve updates',
    category: 'Operations',
    period: 'weekly',
    value: '142 open',
    delta: '-11.8%',
    sentiment: 'Positive',
    summary:
      'Knowledge base usage increased and lowered repetitive tickets across the highest-volume queue.',
    source: 'API / support_snapshot',
  },
  {
    id: 3,
    title: 'Revenue pacing is stable but enterprise deals slowed',
    category: 'Sales',
    period: 'monthly',
    value: '$84.2K',
    delta: '+1.6%',
    sentiment: 'Neutral',
    summary:
      'SMB conversions offset slower enterprise approvals, keeping the month on plan overall.',
    source: 'API / revenue_trends',
  },
  {
    id: 4,
    title: 'Retention risk appeared in the oldest customer cohort',
    category: 'Customer Success',
    period: 'quarterly',
    value: '91.3%',
    delta: '-3.4%',
    sentiment: 'Watch',
    summary:
      'Legacy accounts are interacting less with reporting modules, which may signal renewal pressure.',
    source: 'API / retention_cohorts',
  },
  {
    id: 5,
    title: 'Traffic quality improved across paid acquisition',
    category: 'Marketing',
    period: 'weekly',
    value: '3.9 min',
    delta: '+9.1%',
    sentiment: 'Positive',
    summary:
      'Visitors from refreshed ad groups are spending more time on product pages and comparing plans.',
    source: 'API / campaign_quality',
  },
]

const sentimentStyles: Record<TrendItem['sentiment'], string> = {
  Positive: 'bg-emerald-100 text-emerald-700 ring-emerald-200',
  Neutral: 'bg-sky-100 text-sky-700 ring-sky-200',
  Watch: 'bg-amber-100 text-amber-700 ring-amber-200',
}

const deltaStyles: Record<TrendItem['sentiment'], string> = {
  Positive: 'text-emerald-700',
  Neutral: 'text-sky-700',
  Watch: 'text-amber-700',
}

function App() {
  const [activeFilter, setActiveFilter] = useState<FilterKey>('weekly')

  const activeOption =
    filterOptions.find((option) => option.key === activeFilter) ?? filterOptions[0]
  const filteredTrends = trendData.filter((item) => item.period === activeFilter)
  const visibleTrends = filteredTrends.length > 0 ? filteredTrends : trendData

  return (
    <main className="min-h-screen overflow-hidden bg-[var(--canvas)] text-slate-900">
      <div className="hero-grid pointer-events-none absolute inset-0 opacity-60" />
      <div className="relative mx-auto flex min-h-screen w-full max-w-7xl flex-col px-4 py-6 sm:px-6 lg:px-8">
        <section className="glass-panel relative overflow-hidden rounded-[32px] border border-white/70 px-6 py-6 shadow-[0_30px_120px_rgba(15,23,42,0.14)] sm:px-8 sm:py-8">
          <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-r from-[#f4c46b]/40 via-[#f7dfbd]/40 to-transparent blur-3xl" />
          <div className="relative flex flex-col gap-10">
            <header className="mx-auto flex max-w-4xl flex-col items-center gap-4 text-center">
              <h1 className="font-['Space_Grotesk',sans-serif] text-5xl font-semibold tracking-tight text-slate-950 sm:text-6xl lg:text-7xl">
                Garden Trend Console
              </h1>
              <p className="text-base font-medium text-slate-700 sm:text-lg">
                Data Analysis dashboard for X
              </p>
              <p className="max-w-2xl text-sm leading-7 text-slate-600 sm:text-base">
                This layout is ready to display API-driven trend messages, summary cards, and
                time-based filters without the starter-template noise.
              </p>
            </header>

            <section className="grid gap-6 lg:grid-cols-[1.6fr_1fr]">
              <div className="rounded-[28px] border border-slate-200/80 bg-[linear-gradient(135deg,rgba(255,255,255,0.88),rgba(249,239,227,0.95))] p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.7)] sm:p-6">
                <div className="flex flex-col gap-4 border-b border-slate-200/80 pb-5 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">
                      Time Filters
                    </p>
                    <h2 className="mt-2 font-['Space_Grotesk',sans-serif] text-2xl font-semibold text-slate-950">
                      Trend messages
                    </h2>
                  </div>

                  <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                    {filterOptions.map((option) => {
                      const isActive = option.key === activeFilter

                      return (
                        <button
                          key={option.key}
                          type="button"
                          aria-pressed={isActive}
                          onClick={() => setActiveFilter(option.key)}
                          className={`rounded-2xl px-4 py-3 text-sm font-medium transition duration-300 ${
                            isActive
                              ? `bg-gradient-to-r ${option.accent} text-slate-950 shadow-lg shadow-orange-200/50`
                              : 'bg-white text-slate-600 ring-1 ring-slate-200 hover:bg-slate-50'
                          }`}
                        >
                          {option.label}
                        </button>
                      )
                    })}
                  </div>
                </div>

                <div className="mt-5 space-y-4">
                  {visibleTrends.map((trend, index) => (
                    <article
                      key={trend.id}
                      className="trend-card rounded-[24px] border border-slate-200/80 bg-white/80 p-5 shadow-sm backdrop-blur"
                      style={{ animationDelay: `${index * 90}ms` }}
                    >
                      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                        <div className="space-y-3">
                          <div className="flex flex-wrap items-center gap-2 text-xs uppercase tracking-[0.22em] text-slate-500">
                            <span>{trend.category}</span>
                            <span className="h-1 w-1 rounded-full bg-slate-300" />
                            <span>{trend.period}</span>
                          </div>
                          <h3 className="text-lg font-semibold text-slate-900">{trend.title}</h3>
                          <p className="max-w-2xl text-sm leading-7 text-slate-600">
                            {trend.summary}
                          </p>
                        </div>

                        <div className="flex flex-col gap-3 sm:items-end">
                          <span
                            className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ring-1 ${
                              sentimentStyles[trend.sentiment]
                            }`}
                          >
                            {trend.sentiment}
                          </span>
                          <div className="text-left sm:text-right">
                            <p className="font-['Space_Grotesk',sans-serif] text-3xl font-semibold text-slate-950">
                              {trend.value}
                            </p>
                            <p className={`text-sm font-medium ${deltaStyles[trend.sentiment]}`}>
                              {trend.delta}
                            </p>
                          </div>
                        </div>
                      </div>

                      <div className="mt-4 flex flex-col gap-2 border-t border-slate-200/80 pt-4 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between">
                        <span>Source: {trend.source}</span>
                        <span className="font-medium text-slate-700">Prepared for API card mapping</span>
                      </div>
                    </article>
                  ))}
                </div>
              </div>

              <aside className="flex flex-col gap-6">
                <section className="rounded-[28px] border border-slate-200/80 bg-slate-950 p-6 text-white shadow-[0_24px_70px_rgba(15,23,42,0.34)]">
                  <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Active window</p>
                  <div className="mt-4 flex items-end justify-between gap-4">
                    <div>
                      <h2 className="font-['Space_Grotesk',sans-serif] text-3xl font-semibold">
                        {activeOption.label}
                      </h2>
                      <p className="mt-2 max-w-xs text-sm leading-7 text-slate-300">
                        Filters are already modeled by period so replacing dummy data with an API
                        response is straightforward.
                      </p>
                    </div>
                    <div className={`h-16 w-16 rounded-2xl bg-gradient-to-br ${activeOption.accent}`} />
                  </div>
                  <div className="mt-6 grid grid-cols-2 gap-3">
                    <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                      <p className="text-xs uppercase tracking-[0.25em] text-slate-400">Visible</p>
                      <p className="mt-2 font-['Space_Grotesk',sans-serif] text-3xl font-semibold">
                        {visibleTrends.length}
                      </p>
                    </div>
                    <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                      <p className="text-xs uppercase tracking-[0.25em] text-slate-400">Status</p>
                      <p className="mt-2 font-['Space_Grotesk',sans-serif] text-3xl font-semibold">
                        Live
                      </p>
                    </div>
                  </div>
                </section>
              </aside>
            </section>
          </div>
        </section>
      </div>
    </main>
  )
}

export default App
