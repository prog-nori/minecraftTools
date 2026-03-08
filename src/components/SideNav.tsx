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
        <li key={link}>
          <Link
            to={link}
            className={[
              'group flex items-center',
              'px-5 py-4',
              'text-base font-medium',
              'text-slate-600',
              'hover:text-slate-900',
              'hover:bg-slate-100/70',
              'transition-colors',
              location.pathname === link &&
                'bg-slate-100 text-slate-900 border-r-4 border-slate-900',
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
