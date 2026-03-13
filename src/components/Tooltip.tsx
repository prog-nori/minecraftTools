import type { HTMLAttributes } from 'react'

export const Tooltip: React.FC<
  { text: string } & HTMLAttributes<HTMLDivElement>
> = ({ text, className, ...rest }) => {
  return (
    <div
      className={[
        'tooltip flex items-center justify-center py-1 px-2 bg-slate-900/70 text-white text-center rounded-full whitespace-nowrap',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      {...rest}
    >
      {text}
    </div>
  )
}
