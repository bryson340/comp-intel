"use client"

import { motion } from "framer-motion"
import { useEffect, useState } from "react"
import SalaryTable from "@/components/SalaryTable"
import CompanyCard from "@/components/CompanyCard"
import PageWrapper from "@/components/PageWrapper"

const heroWords = ["Know", "Your", "Worth.", "Compare.", "Earn.", "More."]

export default function Home() {
  const [salaries, setSalaries] = useState<any[]>([])
  const [companies, setCompanies] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)

  const fetchData = async () => {
    setLoading(true)
    setError(false)
    try {
      const [salRes, compRes] = await Promise.all([
        fetch("/api/salaries?limit=100"),
        fetch("/api/companies"),
      ])
      if (!salRes.ok || !compRes.ok) throw new Error("Failed")
      const salData = await salRes.json()
      const compData = await compRes.json()
      setSalaries(salData.salaries || [])
      setCompanies(compData.companies || [])
    } catch {
      setError(true)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { fetchData() }, [])

  return (
    <PageWrapper>
      <section className="py-16 md:py-24 text-center">
        <h1 className="text-4xl md:text-6xl font-bold mb-6">
          {heroWords.map((word, i) => (
            <motion.span
              key={word}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.12, duration: 0.4 }}
              className={`inline-block mr-3 ${i === 2 || i === 5 ? "bg-gradient-to-r from-blue-400 to-violet-400 bg-clip-text text-transparent" : "text-white"}`}
            >
              {word}
            </motion.span>
          ))}
        </h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.5 }}
          className="text-gray-400 text-lg max-w-2xl mx-auto mb-8"
        >
          Real compensation data from Indian tech companies. Transparent, verified, and community-driven.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.4 }}
          className="flex justify-center gap-4"
        >
          <a href="/submit" className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-6 py-3 rounded-xl transition-colors">
            Add Your Salary
          </a>
          <a href="/compare" className="border border-gray-700 hover:border-gray-600 text-gray-300 font-medium px-6 py-3 rounded-xl transition-colors">
            Compare Companies
          </a>
        </motion.div>
      </section>

      <section className="mb-12">
        <h2 className="text-xl font-semibold text-white mb-6">Companies</h2>
        {loading ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {Array.from({ length: 10 }).map((_, i) => (
              <div key={i} className="bg-[#111118] border border-gray-800 rounded-xl p-5 animate-pulse">
                <div className="h-4 bg-gray-800 rounded w-3/4 mb-3" />
                <div className="h-3 bg-gray-800 rounded w-1/2 mb-2" />
                <div className="h-3 bg-gray-800 rounded w-2/3" />
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {companies.map((c: any, i: number) => (
              <CompanyCard key={c.slug} {...c} index={i} />
            ))}
          </div>
        )}
      </section>

      <section>
        <h2 className="text-xl font-semibold text-white mb-6">Salary Entries</h2>
        {error ? (
          <div className="bg-red-500/10 border border-red-500/20 rounded-xl p-8 text-center">
            <p className="text-red-400 mb-4">Failed to load salary data</p>
            <button onClick={fetchData} className="px-4 py-2 bg-red-600/20 border border-red-500/30 rounded-lg text-red-400 hover:bg-red-600/30 transition-colors">
              Retry
            </button>
          </div>
        ) : loading ? (
          <div className="bg-[#111118] border border-gray-800 rounded-xl p-8">
            <div className="animate-pulse space-y-4">
              {Array.from({ length: 8 }).map((_, i) => (
                <div key={i} className="h-10 bg-gray-800/50 rounded" />
              ))}
            </div>
          </div>
        ) : (
          <SalaryTable data={salaries} />
        )}
      </section>
    </PageWrapper>
  )
}
