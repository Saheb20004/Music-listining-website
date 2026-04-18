import Link from 'next/link'
import { ChevronRight } from 'lucide-react'

interface SectionHeaderProps {
  title: string
  href?: string
  label?: string
}

export default function SectionHeader({ title, href, label = 'See all' }: SectionHeaderProps) {
  return (
    <div className="flex items-center justify-between mb-4">
      <h2 className="text-xl font-bold text-white tracking-tight">{title}</h2>
      {href && (
        <Link
          href={href}
          className="flex items-center gap-1 text-sm text-white/40 hover:text-[#E8FF47] transition-colors"
        >
          {label}
          <ChevronRight size={14} />
        </Link>
      )}
    </div>
  )
}
