const levelColors: Record<string, string> = {
  L3: "bg-blue-500/20 text-blue-400 border-blue-500/30",
  L4: "bg-purple-500/20 text-purple-400 border-purple-500/30",
  L5: "bg-emerald-500/20 text-emerald-400 border-emerald-500/30",
  SDE1: "bg-cyan-500/20 text-cyan-400 border-cyan-500/30",
  SDE2: "bg-indigo-500/20 text-indigo-400 border-indigo-500/30",
  SDE3: "bg-violet-500/20 text-violet-400 border-violet-500/30",
  Senior: "bg-amber-500/20 text-amber-400 border-amber-500/30",
  Staff: "bg-rose-500/20 text-rose-400 border-rose-500/30",
}

export default function LevelBadge({ level }: { level: string }) {
  const colors = levelColors[level] || "bg-gray-500/20 text-gray-400 border-gray-500/30"

  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${colors}`}
    >
      {level}
    </span>
  )
}
