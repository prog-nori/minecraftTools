type TextFiledProps = Omit<
  React.InputHTMLAttributes<HTMLInputElement>,
  'onChange'
> & {
  label?: string
  onChange: (v: string) => void
}
export const TextField: React.FC<TextFiledProps> = ({
  label,
  type: _,
  onChange,
  ...rest
}) => {
  return (
    <div className="flex flex-col gap-1 w-full">
      {label && <span className="text-xs text-slate-400">{label}</span>}
      <input
        type="text"
        className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:bg-white"
        onChange={onChange}
        {...rest}
      />
    </div>
  )
}
