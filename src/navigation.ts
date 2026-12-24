export const TABS = [
  { id: 'home', label: 'Home', description: 'Understand the model, its purpose, and how to get started.' },
  { id: 'plan', label: 'Plan', description: 'Set balances, return assumptions, contribution schedules, the savings window, and your planning horizon.' },
  { id: 'income', label: 'Income', description: 'Schedule salary, rental income, Social Security, and other money that offsets spending.' },
  { id: 'expenses', label: 'Expenses', description: 'Schedule living costs, health insurance, alimony, and one-time purchases, with changes over time.' },
  { id: 'instructions', label: 'Instructions', description: 'See the account sales, wallet refills, transfers, and estimated taxes implied by your plan.' },
  { id: 'summary', label: 'Summary', description: 'Read an overview of your assumptions, accounts, cash flows, and projected outcome.' },
  { id: 'timeline', label: 'Timeline', description: 'Follow major income, expense, account, and required-distribution events by year and age.' },
  { id: 'chart', label: 'Net worth', description: 'Explore projected account values, spending, refills, and required distributions. Replay historical returns when enabled.' },
  { id: 'challenge', label: 'AI Validation', description: 'Export a review prompt so another AI can challenge the assumptions, data, and calculations.' },
  { id: 'json', label: 'Save & Load', description: 'Save a copy of your plan, load a saved file, or copy it between browsers and devices.' },
] as const

export type TabId = (typeof TABS)[number]['id']

export function tabFromHash(hash: string): TabId {
  const id = hash.slice(1)
  if (id === 'sweep') return 'plan'
  return TABS.find((item) => item.id === id)?.id ?? 'home'
}
