"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { createBrowserClient } from "@supabase/ssr"
import Header from "@/components/header"
import ClaimCard from "@/components/claim-card"
import ReferralCard from "@/components/referral-card"
import TradeCard from "@/components/trade-card"
import { Card } from "@/components/ui/card"

export const dynamic = "force-dynamic"

export default function Dashboard() {
  const [user, setUser] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    const supabase = createBrowserClient(
      process.env.SUPABASE_NEXT_PUBLIC_SUPABASE_URL!,
      proSUPABASE_NEXT_PUBLIC_SUPABASE_ANON_KEY_ANON_KEY!,
    )
    const fetchUser = async () => {
      const {
        data: { session },
      } = await supabase.auth.getSession()

      if (!session) {
        router.push("/login")
        return
      }

      const { data: userData } = await supabase.from("users").select("*").eq("id", session.user.id).single()

      setUser(userData)
      setLoading(false)
    }

    fetchUser()
  }, [router])

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
        <Header user={user} />
        <div className="flex items-center justify-center h-96">
          <div className="text-white text-xl">Loading...</div>
        </div>
      </div>
    )
  }

  if (!user) {
    return null
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <Header user={user} />

      <main className="max-w-6xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <ClaimCard user={user} onClaim={() => window.location.reload()} />
          <ReferralCard user={user} />
          <TradeCard user={user} />
        </div>

        <div className="mt-8">
          <h2 className="text-2xl font-bold text-white mb-4">Quick Stats</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Card className="bg-slate-800 border-slate-700 p-4">
              <div className="text-slate-400 text-sm">Total Balance</div>
              <div className="text-3xl font-bold text-amber-400">{user.coin_balance}</div>
            </Card>
            <Card className="bg-slate-800 border-slate-700 p-4">
              <div className="text-slate-400 text-sm">Referral Code</div>
              <div className="text-lg font-mono text-amber-400">{user.referral_code}</div>
            </Card>
            <Card className="bg-slate-800 border-slate-700 p-4">
              <div className="text-slate-400 text-sm">Max Supply</div>
              <div className="text-3xl font-bold text-amber-400">600K</div>
            </Card>
            <Card className="bg-slate-800 border-slate-700 p-4">
              <div className="text-slate-400 text-sm">Member Since</div>
              <div className="text-sm text-amber-400">{new Date(user.created_at).toLocaleDateString()}</div>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
