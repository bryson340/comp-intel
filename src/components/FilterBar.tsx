"use client"

import { motion } from "framer-motion"

interface FilterBarProps {
  companySearch: string
  setCompanySearch: (v: string) => void
  roleFilter: string
  setRoleFilter: (v: string) => void
  levelFilter: string
  setLevelFilter: (v: string) => void
  locationFilter: string
  setLocationFilter: (v: string) => void
  yoeMin: string
  setYoeMin: (v: string) => void
  yoeMax: string
  setYoeMax: (v: string) => void
  levels: string[]
  locations: string[]
  roles: string[]
}

export default function FilterBar({
  companySearch, setCompanySearch,
  roleFilter, setRoleFilter,
  levelFilter, setLevelFilter,
  locationFilter, setLocationFilter,
  yoeMin, setYoeMin, yoeMax, setYoeMax,
  levels, locations, roles,
}: FilterBarProps) {
  return (
    <motion.div
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="bg-[#111118] border border-gray-800 rounded-xl p-4 mb-6"
    >
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
        <div>
          <label className="text-xs text-gray-500 mb-1 block">Company</label>
          <input
            type="text"
            value={companySearch}
            onChange={(e) => setCompanySearch(e.target.value)}
            placeholder="Search..."
            className="w-full bg-gray-900 border border-gray-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-blue-500"
          />
        </div>
        <div>
          <label className="text-xs text-gray-500 mb-1 block">Role</label>
          <select value={roleFilter} onChange={(e) => setRoleFilter(e.target.value)} className="w-full bg-gray-900 border border-gray-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-blue-500">
            <option value="">All</option>
            {roles.map((r) => <option key={r} value={r}>{r}</option>)}
          </select>
        </div>
        <div>
          <label className="text-xs text-gray-500 mb-1 block">Level</label>
          <select value={levelFilter} onChange={(e) => setLevelFilter(e.target.value)} className="w-full bg-gray-900 border border-gray-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-blue-500">
            <option value="">All</option>
            {levels.map((l) => <option key={l} value={l}>{l}</option>)}
          </select>
        </div>
        <div>
          <label className="text-xs text-gray-500 mb-1 block">Location</label>
          <select value={locationFilter} onChange={(e) => setLocationFilter(e.target.value)} className="w-full bg-gray-900 border border-gray-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-blue-500">
            <option value="">All</option>
            {locations.map((loc) => <option key={loc} value={loc}>{loc}</option>)}
          </select>
        </div>
        <div>
          <label className="text-xs text-gray-500 mb-1 block">Min YOE</label>
          <input type="number" value={yoeMin} onChange={(e) => setYoeMin(e.target.value)} placeholder="0" className="w-full bg-gray-900 border border-gray-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-blue-500" />
        </div>
        <div>
          <label className="text-xs text-gray-500 mb-1 block">Max YOE</label>
          <input type="number" value={yoeMax} onChange={(e) => setYoeMax(e.target.value)} placeholder="20" className="w-full bg-gray-900 border border-gray-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-blue-500" />
        </div>
      </div>
    </motion.div>
  )
}
