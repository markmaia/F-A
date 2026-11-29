import { Link } from 'react-router-dom'
export default function Breadcrumbs({ crumbs }: { crumbs: { name: string; path: string }[] }) {
  return (
    <nav className="max-w-7xl mx-auto px-6 py-4 text-sm text-[#142D4E]/60">
      {crumbs.map((c, i) => (
        <span key={c.path}>
          {i > 0 && ' / '}
          <Link to={c.path} className="hover:text-[#C6A15B]">{c.name}</Link>
        </span>
      ))}
    </nav>
  )
}
