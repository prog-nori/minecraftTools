import { Link, useLocation } from 'react-router-dom'

const menus = [
  {
    name: 'S字カーブ',
    link: '/s-curve',
  },
  {
    name: 'カーブ',
    link: '/curve',
  },
]
export const SideNav: React.FC = () => {
  const location = useLocation()
  return (
    <ul className="w-full py-8">
      {menus.map(({ name, link }) => (
        <li className={['relative py-2'].join(' ')} key={link}>
          <Link
            to={link}
            className={[
              'relative group flex items-center',
              'px-6 py-1',
              'text-base font-medium',
              'text-slate-600',
              'hover:text-slate-900',
              'hover:bg-slate-100/70',
              'transition-colors',
              location.pathname === link &&
                [
                  'before:content-[""]',
                  'before:absolute',
                  'before:left-0',
                  'before:top-0',
                  'before:h-full',
                  'before:w-2',
                  'before:bg-slate-700',
                  'before:rounded-r-full',
                ].join(' '),
            ]
              .filter(Boolean)
              .join(' ')}
          >
            {name}
          </Link>
        </li>
      ))}
    </ul>
  )
}
