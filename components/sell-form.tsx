"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { getSupabaseClient } from "@/lib/supabase-client"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export default function SellForm({ user, onSuccess }: { user: any; onSuccess: () => void }) {
  const [amount, setAmount] = useState("")
  const [pricePerCoin, setPricePerCoin] = useState("")
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)
  const [supabase, setSupabase] = useState<any>(null)

  useEffect(() => {
    setSupabase(getSupabaseClient())
  }, [])

  const handleSell = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!supabase) return
    setError("")
    setLoading(true)

    try {
      const {
        data: { session },
      } = await supabase.auth.getSession()
      if (!session) return

      const coinAmount = Number.parseInt(amount)
      const price = Number.parseFloat(pricePerCoin)

      if (coinAmount <= 0 || price <= 0) {
        throw new Error("Amount and price must be greater than 0")
      }

      if (coinAmount > user.coin_balance) {
        throw new Error("Insufficient coin balance")
      }

      await supabase.from("trades").insert({
        seller_id: session.user.id,
        amount: coinAmount,
        price_per_coin: price,
        status: "open",
      })

      await supabase
        .from("users")
        .update({
          coin_balance: user.coin_balance - coinAmount,
        })
        .eq("id", session.user.id)

      setAmount("")
      setPricePerCoin("")
      onSuccess()
    } catch (err: any) {
      setError(err.message || "Sell failed")
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSell} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-slate-300 mb-2">Amount to Sell</label>
        <Input
          type="number"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          placeholder="Enter amount"
          required
          className="bg-slate-700 border-slate-600 text-white placeholder:text-slate-500"
        />
        <p className="text-xs text-slate-400 mt-1">Available: {user.coin_balance} coins</p>
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-300 mb-2">Price Per Coin</label>
        <Input
          type="number"
          step="0.01"
          value={pricePerCoin}
          onChange={(e) => setPricePerCoin(e.target.value)}
          placeholder="Enter price"
          required
          className="bg-slate-700 border-slate-600 text-white placeholder:text-slate-500"
        />
      </div>

      {error && <div className="bg-red-500/10 border border-red-500/50 text-red-400 p-3 rounded text-sm">{error}</div>}

      <div className="bg-slate-700/50 p-3 rounded">
        <p className="text-sm text-slate-400">Total Value</p>
        <p className="text-2xl font-bold text-amber-400">
          ${(Number.parseInt(amount || "0") * Number.parseFloat(pricePerCoin || "0")).toFixed(2)}
        </p>
      </div>

      <Button
        type="submit"
        disabled={loading}
        className="w-full bg-orange-500 hover:bg-orange-600 text-white font-bold"
      >
        {loading ? "Creating Sell Order..." : "Create Sell Order"}
      </Button>
    </form>
  )
}
