import { TABS } from '../navigation'

const CONCEPTS = [
  {
    number: '01', title: 'A short-term spending wallet', label: 'Your lower-risk window',
    description: 'Keep a chosen number of years of expenses, after income, in a lower-risk account. Give it a lower expected annual return than your growth accounts. Spending draws from this wallet.',
    detail: 'Adjust the savings window in Plan. Choose regular refills or a rolling window that is topped up each year, and set when optional refills may happen.',
    href: '#plan', link: 'Set your savings window',
  },
  {
    number: '02', title: 'Long-term accounts and assets', label: 'Your wider picture of wealth',
    description: 'Add multiple accounts with their own balances, return assumptions, sale taxes, and contributions. An “account” can represent a brokerage portfolio, retirement savings, or another asset whose value you want included in net worth.',
    detail: 'Long-term sources can replenish the wallet in the order you choose. An asset included here is modeled as a balance that can grow and be sold; choose assumptions that reflect how accessible its value really is.',
    href: '#plan', link: 'Organize your accounts',
  },
  {
    number: '03', title: 'Income over time', label: 'Money that offsets spending',
    description: 'Include salary, rental income, Social Security, or other regular payments. Set when each source starts, how much it pays, and how it changes as your circumstances change.',
    detail: 'Income reduces the amount your wallet needs to cover. It is not automatically invested. To add money directly to an account, use that account’s contribution schedules in Plan.',
    href: '#income', link: 'Add income sources',
  },
  {
    number: '04', title: 'Expenses over time', label: 'What your plan needs to fund',
    description: 'Include living expenses, health insurance, alimony, travel, and major one-time purchases. Use monthly or annual amounts and schedule future changes by date, age, or years from now.',
    detail: 'Recurring periods can increase, decrease, or stop an expense. One-time costs add spending in their scheduled year without replacing your regular budget.',
    href: '#expenses', link: 'Build your spending plan',
  },
] as const

export function HomeTab() {
  return (
    <div className="flex min-w-0 flex-col gap-6 sm:gap-8">
      <section className="overflow-hidden rounded-box border border-base-300 bg-base-100 shadow-sm">
        <div className="grid gap-8 p-5 sm:p-8 lg:grid-cols-2 lg:items-center lg:gap-12 lg:p-10">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-primary">Money Planner</p>
            <h1 className="mt-3 max-w-xl text-3xl font-bold leading-tight tracking-tight sm:text-5xl">Give your money<br className="hidden sm:block" /> a plan for the years ahead.</h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-base-content/75">
              Bring your savings, assets, income, and expenses into one view. Explore how a spending
              wallet and long-term investments could work together to fund your life over time.
            </p>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-base-content/65">
              Compare scenarios, test different assumptions, and see both your total net worth and
              where the money to cover each year’s spending comes from.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href="#plan" className="btn btn-primary">Build your plan <span aria-hidden="true">→</span></a>
              <a href="#chart" className="btn btn-outline">Explore net worth</a>
            </div>
          </div>
          <div className="rounded-box border border-primary/20 bg-primary/5 p-5 sm:p-6" aria-label="How the spending model works">
            <h2 className="text-lg font-semibold">One connected picture</h2>
            <div className="mt-5 rounded-box border border-base-300 bg-base-100 p-4">
              <p className="font-semibold">Long-term accounts &amp; assets</p>
              <p className="mt-1 text-sm text-base-content/65">Grow over time · refill the wallet when needed</p>
            </div>
            <p className="py-3 text-center text-sm text-primary"><span aria-hidden="true">↓</span> Refill your chosen savings window</p>
            <div className="rounded-box border border-primary/30 bg-base-100 p-4">
              <p className="font-semibold">Short-term wallet</p>
              <p className="mt-1 text-sm text-base-content/65">Lower-risk funds available for spending</p>
            </div>
            <p className="py-3 text-center text-sm text-primary"><span aria-hidden="true">↓</span> Fund what income does not cover</p>
            <div className="rounded-box border border-base-300 bg-base-100 p-4">
              <p className="font-semibold">Expenses − income</p>
              <p className="mt-1 text-sm text-base-content/65">Your spending gap, year by year</p>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="concepts-title">
        <div className="mb-5">
          <h2 id="concepts-title" className="text-2xl font-bold tracking-tight">The building blocks</h2>
          <p className="mt-2 text-sm text-base-content/65">Start with what you own, what comes in, and what goes out.</p>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {CONCEPTS.map((concept) => (
            <article key={concept.number} className="flex min-w-0 flex-col rounded-box border border-base-300 bg-base-100 p-5 sm:p-6">
              <div className="flex items-center gap-3">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary" aria-hidden="true">{concept.number}</span>
                <p className="text-xs font-semibold uppercase tracking-wide text-base-content/55">{concept.label}</p>
              </div>
              <h3 className="mt-4 text-xl font-semibold">{concept.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-base-content/80">{concept.description}</p>
              <p className="mt-3 text-sm leading-relaxed text-base-content/60">{concept.detail}</p>
              <a href={concept.href} className="mt-auto inline-flex min-h-11 items-center gap-2 self-start pt-4 text-sm font-semibold text-primary hover:underline">{concept.link} <span aria-hidden="true">→</span></a>
            </article>
          ))}
        </div>
      </section>

      <section aria-labelledby="pages-title" className="rounded-box border border-base-300 bg-base-100 p-5 sm:p-8">
        <h2 id="pages-title" className="text-2xl font-bold tracking-tight">Find your way around</h2>
        <p className="mt-2 text-sm text-base-content/65">Every page has its own link. Bookmark it, or open it in another tab to return directly.</p>
        <nav aria-label="Page guide" className="mt-6 grid gap-3 sm:grid-cols-2">
          {TABS.map((page) => (
            <a key={page.id} href={`#${page.id}`} className="group flex min-w-0 items-start gap-3 rounded-box border border-base-300 p-4 transition-colors hover:border-primary/50 hover:bg-primary/5">
              <div className="min-w-0 flex-1">
                <span className="font-semibold group-hover:text-primary">{page.label}</span>
                <p className="mt-1 text-sm leading-relaxed text-base-content/65">{page.description}</p>
              </div>
              <span className="text-primary" aria-hidden="true">↗</span>
            </a>
          ))}
        </nav>
      </section>

      <aside className="rounded-box border border-base-300 bg-base-100 px-5 py-4 text-sm leading-relaxed text-base-content/65">
        <span className="font-semibold text-base-content">Use the model to ask better questions.</span>{' '}
        Projections follow your assumptions; they are not guaranteed outcomes. Try different returns,
        spending levels, and wallet sizes. Scenarios are saved in this browser. Save &amp; Load lets you keep a
        separate copy; a bookmark opens a page, not a shared copy of your financial data.
      </aside>
    </div>
  )
}
