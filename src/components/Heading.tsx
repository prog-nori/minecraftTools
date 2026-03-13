interface HeadingProps {
  title: string
  description?: string
  size?: 'large' | 'small'
}

export const Heading: React.FC<HeadingProps> = ({
  title,
  description,
  size = 'large',
}) => {
  return (
    <div
      className={[
        'flex flex-col gap-2 w-full',
        size === 'large' && 'mb-4',
      ].join(' ')}
    >
      <h1
        className={[
          'text-slate-900 font-bold',
          size === 'small' && 'text-2xl',
          size === 'large' && 'text-3xl',
        ]
          .filter(Boolean)
          .join(' ')}
      >
        {title}
      </h1>
      {description && (
        <span
          className={[
            'text-slate-500',
            size === 'small' && 'text-xs',
            size === 'large' && 'text-sm',
          ]
            .filter(Boolean)
            .join(' ')}
        >
          {description}
        </span>
      )}
    </div>
  )
}
