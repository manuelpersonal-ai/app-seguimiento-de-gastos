import { CATEGORY_COLORS } from '../utils/constants'

export default function CategoryBadge({ category }) {
  const color = CATEGORY_COLORS[category] || '#6b7280'
  return (
    <span
      className="text-xs font-medium px-2 py-0.5 rounded-full"
      style={{ backgroundColor: `${color}22`, color }}
    >
      {category}
    </span>
  )
}
