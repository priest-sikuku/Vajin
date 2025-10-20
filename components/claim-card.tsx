"use client"

import { useState, useEffect } from "react"
import { getSupabaseClient } from "@/lib/supabase-client"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Gift } from "lucide-react"

export default function ClaimCard({ user, onClaim }: { user: any; onClaim: () => void }) {
  const [canClaim, setCanClaim] = useState(false)
  const [timeLeft, setTimeLeft] = useState("")
  const [loading, setLoading] = useState(false)
  const [supabase, setSupabase] = useState<any>(null)

  useEffect(() => {
    setSupabase(getSupabaseClient())
  }, [])

  useEffect(() => {
    const checkClaimStatus = () => {
      if (!user?.last_claim_time) {
        setCanClaim(true)
        return
      }

      const lastClaim = new Date(user.last_claim_time).getTime()
      const now = new Date().getTime()
      const twoHoursMs = 2 * 60 * 60 * 1000
      const timeSinceLastClaim = now - lastClaim

      if (timeSinceLastClaim >= twoHoursMs) {
        setCanClaim(true)
        setTimeLeft("")
      } else {
        setCanClaim(false)
        const timeRemaining = twoHoursMs - timeSinceLastClaim
        const hours = Math.floor(timeRemaining / (60 * 60 * 1000))
        const minutes = Math.floor((timeRemaining % (60 * 60 * 1000)) / (60 * 1000))
        setTimeLeft(`${hours}h ${minutes}m`)
      }
    }

    checkClaimStatus()
    const interval = setInterval(checkClaimStatus, 60000)

    return () => clearInterval(interval)
  }, [user])

  const handleClaim = async () => {
    if (!supabase) return
    setLoading(true)
    try {
      const {
        data: { session },
      } = await supabase.auth.getSession()
      if (!session) return

      await supabase.from("claims").insert({
        user_id: session.user.id,
        amount: 2,
      })

      await supabase
        .from("users")
        .update({
          coin_balance: (user.coin_balance || 0) + 2,
          last_claim_time: new Date().toISOString(),
        })
        .eq("id", session.user.id)

      onClaim()
    } catch (error) {
      console.error("Claim failed:", error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <Card className="bg-gradient-to-br from-slate-800 to-slate-900 border-amber-500/30 p-6">
      <div className="flex items-center gap-3 mb-4">
        <Gift className="w-6 h-6 text-amber-400" />
        <h3 className="text-xl font-bold text-white">Daily Claim</h3>
      </div>

      <div className="space-y-4">
        <div className="text-center">
          <div className="text-4xl font-bold text-amber-400 mb-2">+2</div>
          <p className="text-slate-400">Coins per claim</p>
        </div>

        {!canClaim && timeLeft && (
          <div className="text-center">
            <p className="text-sm text-slate-400">Next claim in</p>
            <p className="text-2xl font-bold text-amber-400">{timeLeft}</p>
          </div>
        )}

        <Button
          onClick={handleClaim}
          disabled={!canClaim || loading}
          className="w-full bg-amber-500 hover:bg-amber-600 text-black font-bold disabled:opacity-50"
        >
          {loading ? "Claiming..." : canClaim ? "Claim Now" : "Claim Available Soon"}
        </Button>
      </div>
    </Card>
  )
}
