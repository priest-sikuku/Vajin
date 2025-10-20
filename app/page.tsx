"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { createBrowserClient } from "@supabase/ssr"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export const dynamic = "force-dynamic"

export default function Home() {
  const [isLoading, setIsLoading] = useState(true)
  const [user, setUser] = useState(null)
  const router = useRouter()

  useEffect(() => {
    const supabase = createBrowserClient(
      process.env.SUPABASE_NEXT_PUBLIC_SUPABASE_URL!,
      proSUPABASE_NEXT_PUBLIC_SUPABASE_ANON_KEY_ANON_KEY!,
    )
    const checkAuth = async () => {
      const {
        data: { session },
      } = await supabase.auth.getSession()
      if (session) {
        setUser(session.user)
        router.push("/dashboard")
      } else {
        setIsLoading(false)
      }
    }
    checkAuth()
  }, [router])

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-slate-900 to-slate-800">
        <div className="text-white text-xl">Loading...</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex flex-col items-center justify-center px-4">
      <div className="text-center space-y-8 max-w-2xl">
        <div className="space-y-4">
          <h1 className="text-5xl md:text-6xl font-bold text-white">Virtual Coin</h1>
          <p className="text-xl text-slate-300">Claim coins every 2 hours, refer friends, and trade P2P</p>
        </div>

        <div className="grid grid-cols-3 gap-4 py-8">
          <div className="bg-slate-700/50 rounded-lg p-4">
            <div className="text-3xl font-bold text-amber-400">600K</div>
            <div className="text-sm text-slate-300">Max Supply</div>
          </div>
          <div className="bg-slate-700/50 rounded-lg p-4">
            <div className="text-3xl font-bold text-amber-400">2</div>
            <div className="text-sm text-slate-300">Coins/Claim</div>
          </div>
          <div className="bg-slate-700/50 rounded-lg p-4">
            <div className="text-3xl font-bold text-amber-400">2h</div>
            <div className="text-sm text-slate-300">Claim Interval</div>
          </div>
        </div>

        <div className="flex gap-4 justify-center">
          <Link href="/signup">
            <Button size="lg" className="bg-amber-500 hover:bg-amber-600 text-black font-bold">
              Get Started
            </Button>
          </Link>
          <Link href="/login">
            <Button
              size="lg"
              variant="outline"
              className="border-amber-500 text-amber-400 hover:bg-amber-500/10 bg-transparent"
            >
              Sign In
            </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}
