import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { createAccount, createDefaultPlan } from './defaultPlan'
import { openingWalletFunding, simulate } from './simulation'
import { coercePlan } from './storage'
import type { CashFlowSource, Plan, ScheduleStep } from './types'

const schedule = (steps: Array<Partial<ScheduleStep>>): CashFlowSource => ({
  id: 'deposits', name: 'Deposits', disabled: false, steps: steps.map((step, index) => ({
    id: String(index), start: { type: 'now' }, valueType: 'absolute',
    amountPeriod: 'annual', value: 0, annualGrowthPercent: 0, once: false, ...step,
  })),
})

function fixture(): Plan {
  return {
    ...createDefaultPlan(), birthDate: '1975-07-21', planUntilAge: 54,
    keepWalletFull: false, buyDipEnabled: false, incomeSources: [], expenseSources: [],
    accounts: [
      { ...createAccount('shortTerm', { amount: 0, annualReturnPercent: 0 }), id: 'wallet' },
      { ...createAccount('longTerm', { amount: 100, annualReturnPercent: 10, taxRatePercent: 0 }), id: 'target' },
    ],
  }
}

describe('account contributions', () => {
  beforeEach(() => { vi.useFakeTimers(); vi.setSystemTime(new Date(2026, 11, 16)) })
  afterEach(() => vi.useRealTimers())

  it('adds one-time and monthly deposits, stops recurring deposits, and grows them starting next year', () => {
    const plan = fixture()
    plan.accounts[1].contributions = [schedule([
      { once: true, value: 50 },
      { start: { type: 'yearsFromNow', value: 1 }, amountPeriod: 'monthly', value: 100 },
      { once: true, start: { type: 'yearsFromNow', value: 2 }, value: 500 },
      { start: { type: 'yearsFromNow', value: 3 }, value: 0 },
    ])]
    const { points } = simulate(plan)
    expect(points.map((p) => p.contributions)).toEqual([50, 1200, 1700, 0])
    expect(points[0].parts.target).toBe(150)
    expect(points[1].parts.target).toBeCloseTo(1365)
    expect(points[2].parts.target).toBeCloseTo(3201.5)
    expect(points[3].parts.target).toBeCloseTo(3521.65)
    points.slice(1).forEach((point, index) => {
      expect(point.netWorth - points[index].netWorth).toBeCloseTo(point.growth + point.contributions! - point.taxesPaid + point.cashFlow)
    })
  })

  it('supports separate schedules, age/date timing, growth, and disabled schedules', () => {
    const plan = fixture()
    plan.accounts[1].contributions = [
      schedule([{ start: { type: 'date', date: '2027-12-16' }, value: 100 }]),
      { ...schedule([{ start: { type: 'yearsFromNow', value: 1 }, value: 100, annualGrowthPercent: 10 }]), id: 'growth' },
      { ...schedule([{ start: { type: 'age', value: 53, month: 1 }, once: true, value: 25 }]), id: 'age' },
      { ...schedule([{ value: 999 }]), id: 'disabled', disabled: true },
    ]
    const points = simulate(plan).points
    expect(points[0].contributions).toBe(0)
    expect(points[1].contributions).toBeCloseTo(200)
    expect(points[2].contributions).toBeCloseTo(235)
    expect(points[3].contributions).toBeCloseTo(221)
  })

  it('funds wallet spending without counting a deposit as income or an investment return', () => {
    const plan = fixture()
    plan.accounts[0].contributions = [schedule([{ value: 200 }])]
    plan.expenseSources = [schedule([{ value: 150 }])]
    const point = simulate(plan).points[0]
    expect(point.parts.wallet).toBe(50)
    expect(point.parts.target).toBe(100)
    expect(point.income).toBe(0)
    expect(point.growth).toBe(0)
    expect(point.partContributions).toEqual({ wallet: 200, target: 0 })
    expect(point.taxesPaid).toBe(0)
    expect(openingWalletFunding(plan).filled).toBe(0)
  })

  it('includes deposits in a scheduled transfer after growth', () => {
    const plan = fixture()
    plan.accounts[1].contributions = [schedule([{ start: { type: 'yearsFromNow', value: 1 }, once: true, value: 50 }])]
    plan.accounts[1].transfer = { enabled: true, durationYears: 1, targetAccountId: 'wallet', taxExempt: true }
    const point = simulate(plan).points[1]
    expect(point.parts.target).toBe(0)
    expect(point.parts.wallet).toBeCloseTo(160)
  })

  it('preserves schedules in JSON round trips and rejects malformed schedules', () => {
    const plan = fixture()
    plan.accounts[1].contributions = [schedule([{ value: 500, once: true }])]
    const restored = coercePlan(JSON.parse(JSON.stringify(plan)))!
    expect(restored.accounts.find((a) => a.id === 'target')?.contributions).toEqual(plan.accounts[1].contributions)
    expect(coercePlan({ ...plan, accounts: plan.accounts.map((a) => ({ ...a, contributions: [{ steps: 'invalid' }] })) })).toBeNull()
  })
})
