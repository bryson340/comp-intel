"use client"

import { motion } from "framer-motion"
import { useState, useMemo } from "react"
import LevelBadge from "./LevelBadge"
import CompBadge from "./CompBadge"
import FilterBar from "./FilterBar"
import Link from "next/link"

interface SalaryEntry {
  id: string
  company: string
  companySlug: string
  jobTitle: string
  level: string
  baseSalary: number
  bonus: number
  stock: number
  totalComp: number
  location: string
  currency: string
  yearsOfExp: number
  createdAt: string
}

interface SalaryTableProps {
  data: SalaryEntry[]
}

type SortKey = "company" | "jobTitle" | "level" | "baseSalary" | "totalComp" | "location" | "yearsOfExp"
type SortDir = "asc" | "desc"

export default function SalaryTable({ data }: SalaryTableProps) {
  const [sortKey, setSortKey] = useState<SortKey>("totalComp")
  const [sortDir, setSortDir] = useState<SortDir>("desc")
  const [page, setPage] = useState(1)
  const [companySearch, setCompanySearch] = useState("")
  const [roleFilter, setRoleFilter] = useState("")
  const [levelFilter, setLevelFilter] = useState("")
  const [locationFilter, setLocationFilter] = useState("")
  const [yoeMin, setYoeMin] = useState("")
  const [yoeMax, setYoeMax] = useState("")

  const perPage = 15

  const allLevels = useMemo(() => [...new Set(data.map((d) => d.level))].sort(), [data])
  const allLocations = useMemo(() => [...new Set(data.map((d) => d.location))].sort(), [data])
  const allRoles = useMemo(() => [...new Set(data.map((d) => d.jobTitle))].sort(), [data])

  const filtered = useMemo(() => {
    return data.filter((d) => {
      if (companySearch && !d.company.toLowerCase().includes(companySearch.toLowerCase())) return false
      if (roleFilter && d.jobTitle !== roleFilter) return false
      if (levelFilter && d.level !== levelFilter) return false
      if (locationFilter && d.location !== locationFilter) return false
      if (yoeMin && d.yearsOfExp < parseInt(yoeMin)) return false
      if (yoeMax && d.yearsOfExp > parseInt(yoeMax)) return false
      return true
    }).sort((a, b) => {
      const aVal = a[sortKey]
      const bVal = b[sortKey]
      if (typeof aVal === "string" && typeof bVal === "string") {
        return sortDir === "asc" ? aVal.localeCompare(bVal) : bVal.localeCompare(aVal)
      }
      return sortDir === "asc" ? (aVal as number) - (bVal as number) : (bVal as number) - (aVal as number)
    })
  }, [data, companySearch, roleFilter, levelFilter, locationFilter, yoeMin, yoeMax, sortKey, sortDir])

  const totalPages = Math.ceil(filtered.length / perPage)
  const paginated = filtered.slice((page - 1) * perPage, page * perPage)

  const handleSort = (key: SortKey) => {
    if (sortKey === key) setSortDir(sortDir === "asc" ? "desc" : "asc")
    else { setSortKey(key); setSortDir("desc") }
  }

  const SortHeader = ({ label, sortKey: sk }: { label: string; sortKey: SortKey }) => (
    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:text-gray-300 transition-colors" onClick={() => handleSort(sk)}>
      <div className="flex items-center gap-1">
        {label}
        {sortKey === sk && <span className="text-blue-400">{sortDir === "asc" ? "▲" : "▼"}</span>}
      </div>
    </th>
  )

  return (
    <div>
      <FilterBar
        companySearch={companySearch} setCompanySearch={setCompanySearch}
        roleFilter={roleFilter} setRoleFilter={setRoleFilter}
        levelFilter={levelFilter} setLevelFilter={setLevelFilter}
        locationFilter={locationFilter} setLocationFilter={setLocationFilter}
        yoeMin={yoeMin} setYoeMin={setYoeMin} yoeMax={yoeMax} setYoeMax={setYoeMax}
        levels={allLevels} locations={allLocations} roles={allRoles}
      />

      <div className="bg-[#111118] border border-gray-800 rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-800">
                <SortHeader label="Company" sortKey="company" />
                <SortHeader label="Title" sortKey="jobTitle" />
                <SortHeader label="Level" sortKey="level" />
                <SortHeader label="Base" sortKey="baseSalary" />
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Bonus</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Stock</th>
                <SortHeader label="Total Comp" sortKey="totalComp" />
                <SortHeader label="Location" sortKey="location" />
                <SortHeader label="YOE" sortKey="yearsOfExp" />
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-800/50">
              {paginated.map((entry, i) => (
                <motion.tr
                  key={entry.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.03, duration: 0.3 }}
                  className="hover:bg-white/[0.02] transition-colors"
                >
                  <td className="px-4 py-3">
                    <Link href={`/company/${entry.companySlug}`} className="text-blue-400 hover:text-blue-300 transition-colors font-medium">
                      {entry.company}
                    </Link>
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-300">{entry.jobTitle}</td>
                  <td className="px-4 py-3"><LevelBadge level={entry.level} /></td>
                  <td className="px-4 py-3"><CompBadge amount={entry.baseSalary} /></td>
                  <td className="px-4 py-3 text-sm text-gray-300">{entry.bonus > 0 ? <CompBadge amount={entry.bonus} /> : <span className="text-gray-600">—</span>}</td>
                  <td className="px-4 py-3 text-sm text-gray-300">{entry.stock > 0 ? <CompBadge amount={entry.stock} /> : <span className="text-gray-600">—</span>}</td>
                  <td className="px-4 py-3"><CompBadge amount={entry.totalComp} large={false} /></td>
                  <td className="px-4 py-3 text-sm text-gray-400">{entry.location}</td>
                  <td className="px-4 py-3 text-sm text-gray-400">{entry.yearsOfExp}y</td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-12 text-gray-500">No entries match your filters.</div>
        )}

        {totalPages > 1 && (
          <div className="flex items-center justify-between px-4 py-3 border-t border-gray-800">
            <span className="text-sm text-gray-500">{filtered.length} total entries</span>
            <div className="flex gap-2">
              <button disabled={page <= 1} onClick={() => setPage(page - 1)} className="px-3 py-1 text-sm bg-gray-900 border border-gray-700 rounded-lg disabled:opacity-40 text-white hover:border-gray-600 transition-colors">Prev</button>
              <span className="px-3 py-1 text-sm text-gray-400">{page} / {totalPages}</span>
              <button disabled={page >= totalPages} onClick={() => setPage(page + 1)} className="px-3 py-1 text-sm bg-gray-900 border border-gray-700 rounded-lg disabled:opacity-40 text-white hover:border-gray-600 transition-colors">Next</button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
