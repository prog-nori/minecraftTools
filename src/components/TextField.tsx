type TextFiledProps = Omit<
  React.InputHTMLAttributes<HTMLInputElement>,
  'onChange'
> & {
  label?: string
  onChange: (v: string) => void
}
export const TextField: React.FC<TextFiledProps> = ({
  label,
  onChange,
  ...rest
}) => {
  return (
    <div className="flex items-center gap-4 w-full">
      {label && (
        <span className="text-xs text-slate-400 select-none">{label}</span>
      )}
      <input
        className="flex-1 p-3 bg-slate-200 border border-slate-200 rounded-xl focus:outline-none focus:border-slate-700 transition duration-150"
        onChange={(e) => {
          onChange(e.target.value)
        }}
        {...rest}
      />
    </div>
  )
}
