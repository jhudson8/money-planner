import { createEmptyStep } from '../defaultPlan'
import { createId } from '../ids'
import type { CashFlowSource } from '../types'
import { ScheduleStepRow } from './ScheduleStepRow'

export function AccountContributions({ contributions, birthDate, onChange }: {
  contributions: CashFlowSource[]
  birthDate: string | null
  onChange: (contributions: CashFlowSource[]) => void
}) {
  function update(source: CashFlowSource) {
    onChange(contributions.map((item) => item.id === source.id ? source : item))
  }

  function add(once: boolean) {
    onChange([...contributions, {
      id: createId(),
      name: once ? 'One-time contribution' : 'Recurring contribution',
      steps: [{ ...createEmptyStep(), start: { type: 'now' }, once }],
    }])
  }

  return (
    <section className="card bg-base-100 shadow-sm border border-base-200">
      <div className="card-body p-4 sm:p-6 gap-4">
        <h3 className="card-title">Contributions</h3>
        <p className="text-sm text-base-content/70">
          Add outside money directly to this account. Deposits are net amounts, separate from your income
          budget, with no modeled tax deduction. This annual projection adds deposits after growth and
          before transfers and spending; deposits starting now are included in the first chart year.
        </p>
        <div className="flex flex-wrap gap-2">
          <button type="button" className="btn btn-outline btn-sm" onClick={() => add(true)}>Add one-time contribution</button>
          <button type="button" className="btn btn-outline btn-sm" onClick={() => add(false)}>Add recurring contribution</button>
        </div>
        {contributions.map((source) => (
          <div key={source.id} className="rounded-box border border-base-300 p-3 sm:p-4 flex flex-col gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <input
                aria-label="Contribution name"
                className="input min-w-0 flex-1"
                value={source.name}
                onChange={(event) => update({ ...source, name: event.target.value })}
              />
              <label className="flex items-center gap-2 text-sm">
                <input type="checkbox" className="toggle toggle-sm" checked={!source.disabled}
                  onChange={(event) => update({ ...source, disabled: !event.target.checked })} />
                Enabled
              </label>
              <button type="button" className="btn btn-ghost btn-sm text-error"
                onClick={() => onChange(contributions.filter((item) => item.id !== source.id))}>Delete contribution</button>
            </div>
            {source.steps.map((step, index) => (
              <ScheduleStepRow
                key={step.id}
                step={step}
                kind="contribution"
                index={index}
                birthDate={birthDate}
                canRemove={source.steps.length > 1}
                onChange={(next) => update({ ...source, steps: source.steps.map((item) => item.id === step.id ? next : item) })}
                onRemove={() => update({ ...source, steps: source.steps.filter((item) => item.id !== step.id) })}
              />
            ))}
            <p className="text-xs text-base-content/60">
              Later recurring periods replace the earlier amount in this schedule. Add a period with $0 to stop it.
              One-time periods add to recurring amounts; separate schedules add together.
            </p>
            <button type="button" className="btn btn-ghost btn-sm self-start"
              onClick={() => update({ ...source, steps: [...source.steps, createEmptyStep()] })}>Add contribution period</button>
          </div>
        ))}
      </div>
    </section>
  )
}
