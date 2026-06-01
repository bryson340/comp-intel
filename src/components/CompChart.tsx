"use client"

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts"
import { motion } from "framer-motion"

interface DataPoint {
  level: string
  [key: string]: number | string
}

interface CompChartProps {
  data: DataPoint[]
  dataKeys: { key: string; color: string; name: string }[]
  title: string
}

export default function CompChart({ data, dataKeys, title }: CompChartProps) {
  if (!data || data.length === 0) return null

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-[#111118] border border-gray-800 rounded-xl p-6"
    >
      <h3 className="text-lg font-semibold text-white mb-6">{title}</h3>
      <ResponsiveContainer width="100%" height={350}>
        <BarChart data={data} margin={{ top: 10, right: 10, left: 10, bottom: 10 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" />
          <XAxis dataKey="level" tick={{ fill: "#9ca3af", fontSize: 12 }} axisLine={{ stroke: "#1f2937" }} />
          <YAxis tick={{ fill: "#9ca3af", fontSize: 12 }} axisLine={{ stroke: "#1f2937" }} tickFormatter={(v) => `₹${(v / 100000).toFixed(0)}L`} />
          <Tooltip
            contentStyle={{ background: "#1a1a25", border: "1px solid #2d2d3a", borderRadius: "8px", color: "#fff" }}
            formatter={(value: number) => [`₹${value.toLocaleString("en-IN")}`, ""]}
          />
          <Legend wrapperStyle={{ paddingTop: "10px" }} />
          {dataKeys.map((dk) => (
            <Bar
              key={dk.key}
              dataKey={dk.key}
              name={dk.name}
              fill={dk.color}
              radius={[4, 4, 0, 0]}
              animationBegin={0}
              animationDuration={800}
            />
          ))}
        </BarChart>
      </ResponsiveContainer>
    </motion.div>
  )
}
