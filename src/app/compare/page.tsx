"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import PageWrapper from "@/components/PageWrapper"
import CompChart from "@/components/CompChart"
import CompBadge from "@/components/CompBadge"

const companyColors = ["#3b82f6", "#7c3aed", "#10b981", "#f59e0b", "#ef4444"]

export default function ComparePage() {
  const [search, setSearch] = useState("")
  const [selected, setSelected] = useState<string[]>([])
  const [allCompanies, setAllCompanies] = useState<{ name: string; slug: string }[]>([])
  const [compareData, setCompareData] = useState<any>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(false)

  useEffect(() => {
    fetch("/api/companies")
      .then((r) => r.json())
      .then((d) => setAllCompanies(d.companies || []))
      .catch(() => {})
  }, [])

  const fetchCompare = async (companies: string[]) => {
    if (companies.length < 2) return
    setLoading(true)
    setError(false)
    try {
      const res = await fetch(`/api/compare?companies=${companies.join(",")}`)
      if (!res.ok) throw new Error("Failed")
      const data = await res.json()
      setCompareData(data)
    } catch {
      setError(true)
    } finally {
      setLoading(false)
    }
  }

  const toggleCompany = (slug: string) => {
    let newSelected: string[]
    if (selected.includes(slug)) {
      newSelected = selected.filter((s) => s !== slug)
    } else {
      if (selected.length >= 3) return
      newSelected = [...selected, slug]
    }
    setSelected(newSelected)
    if (newSelected.length >= 2) fetchCompare(newSelected)
    else setCompareData(null)
  }

  const filtered = allCompanies.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase())
  )

  const chartDataKeys = (compareData?.companies || []).map((c: any, i: number) => ({
    key: c.name,
    name: c.name,
    color: companyColors[i % companyColors.length],
  }))

  return (
    <PageWrapper>
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-3xl font-bold text-white mb-2">Compare Companies</h1>
        <p className="text-gray-400 mb-8">Select 2-3 companies to compare compensation side-by-side.</p>
      </motion.div>

      <div className="bg-[#111118] border border-gray-800 rounded-xl p-4 mb-8">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search companies..."
          className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-blue-500 mb-3"
        />
        <div className="flex flex-wrap gap-2">
          {filtered.slice(0, 20).map((c) => {
            const isSel = selected.includes(c.slug)
            return (
              <button
                key={c.slug}
                onClick={() => toggleCompany(c.slug)}
                disabled={!isSel && selected.length >= 3}
                className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                  isSel
                    ? "bg-blue-600 text-white"
                    : "bg-gray-900 text-gray-400 border border-gray-700 hover:border-gray-600"
                } disabled:opacity-40`}
              >
                {c.name}
              </button>
            )
          })}
        </div>
        {selected.length < 2 && (
          <p className="text-sm text-gray-500 mt-3">Select at least 2 companies</p>
        )}
      </div>

      {loading && (
        <div className="flex items-center justify-center py-20">
          <div className="animate-spin w-8 h-8 border-2 border-blue-500 border-t-transparent rounded-full" />
        </div>
      )}

      {error && (
        <div className="bg-red-500/10 border border-red-500/20 rounded-xl p-8 text-center">
          <p className="text-red-400 mb-4">Failed to load comparison data</p>
          <button onClick={() => fetchCompare(selected)} className="px-4 py-2 bg-red-600/20 border border-red-500/30 rounded-lg text-red-400">
            Retry
          </button>
        </div>
      )}

      {compareData && !loading && (
        <AnimatePresence>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {compareData.companies.map((c: any, i: number) => (
                <motion.div
                  key={c.slug}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-[#111118] border border-gray-800 rounded-xl p-6"
                  style={{ borderTopColor: companyColors[i], borderTopWidth: 2 }}
                >
                  <h3 className="text-lg font-semibold text-white mb-1">{c.name}</h3>
                  <p className="text-sm text-gray-500 mb-4">{c.count} entries</p>
                  <div className="space-y-3">
                    <div>
                      <p className="text-xs text-gray-500">Avg Base</p>
                      <CompBadge amount={c.avgBase} />
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Avg Total Comp</p>
                      <p className="text-2xl font-bold text-white font-mono">₹{(c.avgTotal / 100000).toFixed(1)}L</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            <CompChart
              data={compareData.chartData || []}
              dataKeys={chartDataKeys}
              title="Average Total Compensation by Level"
            />

            <div className="bg-[#111118] border border-gray-800 rounded-xl p-6">
              <h3 className="text-lg font-semibold text-white mb-4">Level-by-Level Comparison</h3>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-800">
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Level</th>
                      {compareData.companies.map((c: any, i: number) => (
                        <th key={c.slug} className="px-4 py-3 text-left text-xs font-medium uppercase" style={{ color: companyColors[i] }}>{c.name}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-800/50">
                    {compareData.allLevels.map((level: string) => {
                      const vals = compareData.companies.map((c: any) =>
                        c.levelData.find((l: any) => l.level === level)
                      )
                      const maxVal = Math.max(...vals.map((v: any) => v?.avgTotal || 0))
                      return (
                        <tr key={level} className="hover:bg-white/[0.02]">
                          <td className="px-4 py-3 text-sm text-gray-300 font-medium">{level}</td>
                          {vals.map((v: any, i: number) => (
                            <td key={i} className="px-4 py-3">
                              <span className={`text-sm font-mono ${v?.avgTotal === maxVal && maxVal > 0 ? "text-emerald-400 font-bold" : "text-gray-300"}`}>
                                {v?.avgTotal ? `₹${(v.avgTotal / 100000).toFixed(1)}L` : "—"}
                                {v?.avgTotal === maxVal && maxVal > 0 && <span className="ml-1 text-xs">👑</span>}
                              </span>
                            </td>
                          ))}
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      )}

      {!compareData && !loading && selected.length >= 2 && (
        <div className="text-center py-12 text-gray-500">Select companies to see comparison data.</div>
      )}
    </PageWrapper>
  )
}
