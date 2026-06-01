"use client"

import { useEffect, useState } from "react"
import { useParams } from "next/navigation"
import { motion } from "framer-motion"
import PageWrapper from "@/components/PageWrapper"
import CompChart from "@/components/CompChart"
import LevelBadge from "@/components/LevelBadge"
import CompBadge from "@/components/CompBadge"

export default function CompanyPage() {
  const { slug } = useParams<{ slug: string }>()
  const [data, setData] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)

  const fetchData = async () => {
    setLoading(true)
    setError(false)
    try {
      const res = await fetch(`/api/companies/${slug}`)
      if (!res.ok) throw new Error("Not found")
      const d = await res.json()
      setData(d)
    } catch {
      setError(true)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { fetchData() }, [slug])

  if (loading) {
    return (
      <PageWrapper>
        <div className="animate-pulse space-y-6">
          <div className="h-8 bg-gray-800 rounded w-64" />
          <div className="h-4 bg-gray-800 rounded w-32" />
          <div className="grid grid-cols-3 gap-4">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="h-24 bg-gray-800 rounded-xl" />
            ))}
          </div>
          <div className="h-80 bg-gray-800 rounded-xl" />
        </div>
      </PageWrapper>
    )
  }

  if (error || !data) {
    return (
      <PageWrapper>
        <div className="text-center py-20">
          <p className="text-gray-400 mb-4">Company not found or failed to load data.</p>
          <button onClick={fetchData} className="px-4 py-2 bg-gray-900 border border-gray-700 rounded-lg text-gray-300 hover:border-gray-600 transition-colors">
            Retry
          </button>
        </div>
      </PageWrapper>
    )
  }

  const chartData = data.levelBreakdown.map((lb: any) => ({
    level: lb.level,
    "Avg Base": lb.avgBase,
    "Avg Total": lb.avgTotal,
  }))

  return (
    <PageWrapper>
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-3xl font-bold text-white mb-1">{data.company}</h1>
        <p className="text-gray-500 mb-8">{data.totalEntries} salary entries</p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-[#111118] border border-gray-800 rounded-xl p-6"
        >
          <p className="text-sm text-gray-500 mb-1">Average Base</p>
          <p className="text-2xl font-bold text-white font-mono">₹{(data.avgBase / 100000).toFixed(1)}L</p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-[#111118] border border-gray-800 rounded-xl p-6"
        >
          <p className="text-sm text-gray-500 mb-1">Average Total Comp</p>
          <p className="text-2xl font-bold text-blue-400 font-mono">₹{(data.avgTotal / 100000).toFixed(1)}L</p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-[#111118] border border-gray-800 rounded-xl p-6"
        >
          <p className="text-sm text-gray-500 mb-1">Total Entries</p>
          <p className="text-2xl font-bold text-white font-mono">{data.totalEntries}</p>
        </motion.div>
      </div>

      <div className="mb-8">
        <CompChart
          data={chartData}
          dataKeys={[
            { key: "Avg Base", color: "#3b82f6", name: "Avg Base" },
            { key: "Avg Total", color: "#7c3aed", name: "Avg Total" },
          ]}
          title="Compensation by Level"
        />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="bg-[#111118] border border-gray-800 rounded-xl overflow-hidden"
      >
        <div className="px-6 py-4 border-b border-gray-800">
          <h3 className="text-lg font-semibold text-white">All Submissions</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-800">
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Title</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Level</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Base</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Bonus</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Stock</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Total</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Location</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">YOE</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-800/50">
              {data.salaries.map((entry: any, i: number) => (
                <motion.tr
                  key={entry.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.02, duration: 0.25 }}
                  className="hover:bg-white/[0.02] transition-colors"
                >
                  <td className="px-4 py-3 text-sm text-gray-300">{entry.jobTitle}</td>
                  <td className="px-4 py-3"><LevelBadge level={entry.level} /></td>
                  <td className="px-4 py-3"><CompBadge amount={entry.baseSalary} /></td>
                  <td className="px-4 py-3 text-sm text-gray-300">{entry.bonus > 0 ? <CompBadge amount={entry.bonus} /> : <span className="text-gray-600">—</span>}</td>
                  <td className="px-4 py-3 text-sm text-gray-300">{entry.stock > 0 ? <CompBadge amount={entry.stock} /> : <span className="text-gray-600">—</span>}</td>
                  <td className="px-4 py-3"><CompBadge amount={entry.totalComp} /></td>
                  <td className="px-4 py-3 text-sm text-gray-400">{entry.location}</td>
                  <td className="px-4 py-3 text-sm text-gray-400">{entry.yearsOfExp}y</td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </PageWrapper>
  )
}
