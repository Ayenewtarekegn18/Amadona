"use client"

import { Field as BaseField } from "@base-ui/react/field"
import { Select } from "@base-ui/react/select"
import { Check, ChevronDown } from "lucide-react"
import s from "./Field.module.css"

type Props = {
  name: string; label: string; value: string; onChange: (v: string) => void
  error?: string; type?: string; autoComplete?: string; placeholder?: string
  options?: string[]; multiline?: boolean; full?: boolean
}

// One labelled control with its error line, built on base-ui Field so label, control and error are wired together.
export function Field({ name, label, value, onChange, error, options, multiline, full, type, autoComplete, placeholder }: Props) {
  return (
    <BaseField.Root name={name} invalid={!!error} className={`${s.field} ${full ? s.full : ""}`}>
      <BaseField.Label className={s.label}>{label}</BaseField.Label>
      {options ? (
        <Choice value={value} onChange={onChange} options={options} />
      ) : (
        <BaseField.Control
          className={s.control} value={value} type={type} autoComplete={autoComplete} placeholder={placeholder}
          onValueChange={(v) => onChange(String(v))}
          render={multiline ? <textarea rows={4} /> : undefined}
        />
      )}
      <BaseField.Error className={s.err} match={!!error}>{error}</BaseField.Error>
    </BaseField.Root>
  )
}

// A branded dropdown in place of the browser's own: cut trigger, steel list, molten tick on the chosen line.
function Choice({ value, onChange, options }: { value: string; onChange: (v: string) => void; options: string[] }) {
  return (
    <Select.Root value={value} onValueChange={(v) => v && onChange(v)} items={options.map((o) => ({ value: o, label: o }))}>
      <Select.Trigger className={`${s.control} ${s.trigger}`}>
        <Select.Value />
        <Select.Icon className={s.chev}><ChevronDown aria-hidden="true" /></Select.Icon>
      </Select.Trigger>
      <Select.Portal>
        <Select.Positioner className={`ore ${s.positioner}`} sideOffset={6} alignItemWithTrigger={false}>
          <Select.Popup className={s.popup}>
            {options.map((o) => (
              <Select.Item key={o} value={o} className={s.item}>
                <Select.ItemText>{o}</Select.ItemText>
                <Select.ItemIndicator className={s.tick}><Check aria-hidden="true" /></Select.ItemIndicator>
              </Select.Item>
            ))}
          </Select.Popup>
        </Select.Positioner>
      </Select.Portal>
    </Select.Root>
  )
}
