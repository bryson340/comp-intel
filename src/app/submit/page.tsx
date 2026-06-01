"use client"

import { motion, AnimatePresence } from "framer-motion"
import { useSession } from "next-auth/react"
import { useRouter } from "next/navigation"
import { useState, useEffect } from "react"
import PageWrapper from "@/components/PageWrapper"

const fields = [
  { key: "company", label: "Company", type: "text", placeholder: "e.g. Google, Microsoft, Flipkart" },
  { key: "jobTitle", label: "Job Title", type: "text", placeholder: "e.g. Software Engineer" },
  { key: "level", label: "Level", type: "text", placeholder: "e.g. L3, SDE2, Senior" },
  { key: "baseSalary", label: "Base Salary (₹)", type: "number", placeholder: "e.g. 2500000" },
  { key: "bonus", label: "Bonus (₹) — optional", type: "number", placeholder: "Defaults to 0" },
  { key: "stock", label: "Stock / RSU (₹) — optional", type: "number", placeholder: "Defaults to 0" },
  { key: "location", label: "Location", type: "text", placeholder: "e.g. Bangalore, Remote" },
  { key: "yearsOfExp", label: "Years of Experience", type: "number", placeholder: "e.g. 4" },
  { key: "currency", label: "Currency", type: "text", placeholder: "INR", defaultValue: "INR" },
]

export default function SubmitPage() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [form, setForm] = useState<Record<string, string>>({})
  const [errors, setErrors] = useState<string[]>([])
  const [success, setSuccess] = useState(false)
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login?callbackUrl=/submit")
    }
  }, [status, router])

  if (status === "loading" || !session) {
    return (
      <PageWrapper>
        <div className="flex items-center justify-center min-h-[50vh]">
          <div className="animate-spin w-8 h-8 border-2 border-blue-500 border-t-transparent rounded-full" />
        </div>
      </PageWrapper>
    )
  }

  const handleChange = (key: string, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }))
    setErrors([])
  }

  const validate = () => {
    const errs: string[] = []
    if (!form.company?.trim()) errs.push("Company is required")
    if (!form.jobTitle?.trim()) errs.push("Job title is required")
    if (!form.level?.trim()) errs.push("Level is required")
    if (!form.baseSalary || parseFloat(form.baseSalary) < 0) errs.push("Base salary must be a positive number")
    if (form.bonus && parseFloat(form.bonus) < 0) errs.push("Bonus must be a positive number")
    if (form.stock && parseFloat(form.stock) < 0) errs.push("Stock must be a positive number")
    if (!form.yearsOfExp || parseInt(form.yearsOfExp) < 0) errs.push("Years of experience must be a positive number")
    return errs
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const errs = validate()
    if (errs.length > 0) { setErrors(errs); return }

    setSubmitting(true)
    try {
      const res = await fetch("/api/salaries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          company: form.company,
          jobTitle: form.jobTitle,
          level: form.level,
          baseSalary: parseFloat(form.baseSalary),
          bonus: form.bonus ? parseFloat(form.bonus) : 0,
          stock: form.stock ? parseFloat(form.stock) : 0,
          location: form.location || "Remote",
          yearsOfExp: parseInt(form.yearsOfExp),
          currency: form.currency || "INR",
        }),
      })

      if (!res.ok) {
        const data = await res.json()
        setErrors([data.error || "Submission failed"])
      } else {
        setSuccess(true)
        setTimeout(() => router.push("/"), 2000)
      }
    } catch {
      setErrors(["Network error. Please try again."])
    } finally {
      setSubmitting(false)
    }
  }

  if (success) {
    return (
      <PageWrapper>
        <div className="flex flex-col items-center justify-center min-h-[50vh]">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 200, damping: 15 }}
            className="w-20 h-20 bg-emerald-500 rounded-full flex items-center justify-center mb-6"
          >
            <motion.svg
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="w-10 h-10 text-white"
              fill="none" viewBox="0 0 24 24" stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
            </motion.svg>
          </motion.div>
          <motion.h2 initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="text-2xl font-bold text-white mb-2">
            Salary Submitted!
          </motion.h2>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }} className="text-gray-400">
            Redirecting to salary table...
          </motion.p>
        </div>
      </PageWrapper>
    )
  }

  return (
    <PageWrapper>
      <div className="max-w-2xl mx-auto">
        <motion.h1
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-3xl font-bold text-white mb-2"
        >
          Add Your Salary
        </motion.h1>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }} className="text-gray-400 mb-8">
          Help the community by sharing your compensation data anonymously.
        </motion.p>

        <AnimatePresence>
          {errors.length > 0 && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="bg-red-500/10 border border-red-500/20 rounded-xl p-4 mb-6"
            >
              {errors.map((err, i) => (
                <p key={i} className="text-red-400 text-sm">{err}</p>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        <form onSubmit={handleSubmit} className="space-y-5">
          {fields.map((field, i) => (
            <motion.div
              key={field.key}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05, duration: 0.3 }}
            >
              <label className="text-sm text-gray-400 block mb-1.5">{field.label}</label>
              <input
                type={field.type}
                value={form[field.key] || ""}
                onChange={(e) => handleChange(field.key, e.target.value)}
                placeholder={field.placeholder}
                className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-blue-500 transition-colors"
              />
            </motion.div>
          ))}

          <motion.button
            type="submit"
            disabled={submitting}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="w-full bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white font-medium py-3 rounded-xl transition-colors mt-4"
          >
            {submitting ? "Submitting..." : "Submit Salary"}
          </motion.button>
        </form>
      </div>
    </PageWrapper>
  )
}
