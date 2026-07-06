import { useId, useState, type InputHTMLAttributes } from 'react'

interface FloatingInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string
  error?: string
  as?: 'input' | 'textarea'
}

export function FloatingInput({ label, error, as = 'input', className = '', ...props }: FloatingInputProps) {
  const id = useId()
  const [focused, setFocused] = useState(false)
  const Comp: any = as === 'textarea' ? 'textarea' : 'input'

  return (
    <div className="relative">
      <Comp
        id={id}
        rows={as === 'textarea' ? 4 : undefined}
        onFocus={() => setFocused(true)}
        onBlur={(e: any) => {
          setFocused(false)
          props.onBlur?.(e)
        }}
        placeholder=" "
        className={`peer w-full rounded-xl border bg-ink-50/[0.03] px-4 pt-6 pb-2.5 text-sm text-ink-50 outline-none transition-colors duration-200 ${
          error ? 'border-red-500/60' : focused ? 'border-brand-400' : 'border-ink-200/15'
        } ${className}`}
        {...props}
      />
      <label
        htmlFor={id}
        className="absolute left-4 top-4 origin-left text-sm text-ink-400 transition-all duration-200 peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm peer-focus:top-2 peer-focus:text-xs peer-focus:text-brand-300 peer-[:not(:placeholder-shown)]:top-2 peer-[:not(:placeholder-shown)]:text-xs"
      >
        {label}
      </label>
      {error && <p className="mt-1.5 text-xs text-red-400">{error}</p>}
    </div>
  )
}
