"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { getSupabaseClient } from "@/lib/supabase-client"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { LogOut, User, TrendingUp } from "lucide-react"

export default function Header({ user }: { user: any }) {
  const [showMenu, setShowMenu] = useState(false)
  const [supabase, setSupabase] = useState<any>(null)
  const router = useRouter()

  useEffect(() => {
    setSupabase(getSupabaseClient())
  }, [])

  const handleLogout = async () => {
    if (!supabase) return
    await supabase.auth.signOut()
    router.push("/")
  }

  return (
    <header className="bg-slate-800/50 backdrop-blur border-b border-slate-700 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/dashboard" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-amber-500 rounded-lg flex items-center justify-center font-bold text-black">
              VC
            </div>
            <span className="text-xl font-bold text-white hidden sm:inline">Virtual Coin</span>
          </Link>

          {/* Center - Coin Balance */}
          <div className="flex items-center gap-2 bg-slate-700/50 px-4 py-2 rounded-lg">
            <div className="w-6 h-6 bg-amber-500 rounded-full flex items-center justify-center text-xs font-bold text-black">
              $
            </div>
            <span className="text-white font-bold">{user?.coin_balance || 0}</span>
          </div>

          {/* Right - Navigation Buttons */}
          <div className="flex items-center gap-2 sm:gap-4">
            <Link href="/trade">
              <Button variant="ghost" size="sm" className="text-amber-400 hover:bg-amber-500/10 gap-2">
                <TrendingUp className="w-4 h-4" />
                <span className="hidden sm:inline">Trade</span>
              </Button>
            </Link>

            <div className="relative">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowMenu(!showMenu)}
                className="text-slate-300 hover:bg-slate-700 gap-2"
              >
                <User className="w-4 h-4" />
                <span className="hidden sm:inline">Profile</span>
              </Button>

              {showMenu && (
                <div className="absolute right-0 mt-2 w-48 bg-slate-700 border border-slate-600 rounded-lg shadow-lg">
                  <div className="p-4 border-b border-slate-600">
                    <p className="text-sm text-slate-300">{user?.email}</p>
                    <p className="text-xs text-slate-400">@{user?.username}</p>
                  </div>
                  <button
                    onClick={handleLogout}
                    className="w-full text-left px-4 py-2 text-red-400 hover:bg-slate-600 flex items-center gap-2"
                  >
                    <LogOut className="w-4 h-4" />
                    Logout
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
