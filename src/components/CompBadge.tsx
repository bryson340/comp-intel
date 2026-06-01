export default function CompBadge({ amount, large }: { amount: number; large?: boolean }) {
  const format = (n: number) => {
    if (n >= 10000000) return `₹${(n / 10000000).toFixed(1)}Cr`
    if (n >= 100000) return `₹${(n / 100000).toFixed(1)}L`
    if (n >= 1000) return `₹${(n / 1000).toFixed(1)}K`
    return `₹${n.toLocaleString("en-IN")}`
  }

  return (
    <span className={`font-mono font-semibold ${large ? "text-2xl text-white" : "text-sm text-gray-200"}`}>
      {format(amount)}
    </span>
  )
}
