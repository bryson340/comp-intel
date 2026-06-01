"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import CompBadge from "./CompBadge"

interface CompanyCardProps {
  name: string
  slug: string
  count: number
  avgBase: number
  avgTotal: number
  index: number
}

export default function CompanyCard({ name, slug, count, avgBase, avgTotal, index }: CompanyCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.4 }}
    >
      <Link href={`/company/${slug}`}>
        <div className="bg-[#111118] border border-gray-800 rounded-xl p-5 hover:border-gray-700 transition-all hover:bg-[#151520] group cursor-pointer">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-lg font-semibold text-white group-hover:text-blue-400 transition-colors">
              {name}
            </h3>
            <span className="text-xs text-gray-500 bg-gray-800 px-2 py-1 rounded-full">{count} entries</span>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-xs text-gray-500 mb-1">Avg Base</p>
              <CompBadge amount={avgBase} />
            </div>
            <div>
              <p className="text-xs text-gray-500 mb-1">Avg Total</p>
              <CompBadge amount={avgTotal} />
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  )
}
