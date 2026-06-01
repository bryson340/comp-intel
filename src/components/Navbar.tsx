"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { useSession, signOut } from "next-auth/react"
import { useState } from "react"
import AuthModal from "./AuthModal"
function NavbarInner() {
  const { data: session } = useSession()
  const [authOpen, setAuthOpen] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <>
      <motion.nav
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="sticky top-0 z-40 border-b border-gray-800 bg-[#0a0a0f]/80 backdrop-blur-xl"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-violet-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">C</span>
              </div>
              <span className="text-lg font-bold text-white">CompIntel</span>
            </Link>

            <div className="hidden md:flex items-center gap-6">
              <Link href="/" className="text-sm text-gray-400 hover:text-white transition-colors">Salaries</Link>
              <Link href="/compare" className="text-sm text-gray-400 hover:text-white transition-colors">Compare</Link>
              <Link href="/submit" className="text-sm text-gray-400 hover:text-white transition-colors">Add Salary</Link>
            </div>

            <div className="flex items-center gap-3">
              {session?.user ? (
                <div className="flex items-center gap-3">
                  {session.user.image && (
                    <img src={session.user.image} alt="" className="w-7 h-7 rounded-full" />
                  )}
                  <span className="text-sm text-gray-300 hidden sm:block">{session.user.name}</span>
                  <button onClick={() => signOut()} className="text-xs text-gray-500 hover:text-red-400 transition-colors">Logout</button>
                </div>
              ) : (
                <button onClick={() => setAuthOpen(true)} className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors">
                  Sign In
                </button>
              )}
              <button onClick={() => setMobileOpen(!mobileOpen)} className="md:hidden text-gray-400">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={mobileOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
                </svg>
              </button>
            </div>
          </div>

          {mobileOpen && (
            <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} className="md:hidden pb-4 border-t border-gray-800 pt-4 space-y-3">
              <Link href="/" onClick={() => setMobileOpen(false)} className="block text-sm text-gray-400 hover:text-white">Salaries</Link>
              <Link href="/compare" onClick={() => setMobileOpen(false)} className="block text-sm text-gray-400 hover:text-white">Compare</Link>
              <Link href="/submit" onClick={() => setMobileOpen(false)} className="block text-sm text-gray-400 hover:text-white">Add Salary</Link>
            </motion.div>
          )}
        </div>
      </motion.nav>
      <AuthModal isOpen={authOpen} onClose={() => setAuthOpen(false)} />
    </>
  )
}

export default function Navbar() {
  return <NavbarInner />
}
