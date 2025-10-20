"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { getSupabaseClient } from "@/lib/supabase-client"
import { Button } from "@/components/ui/button"

export default function BuyForm({ user, onSuccess }: { user: any; onSuccess: () => void }) {
  const [tradeId, setTradeId] = useState("")
  const [trades, setTrades] = useState<any[]>([])
  const [selectedTrade, setSelectedTrade] = useState<any>(null)
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)
  const [supabase, setSupabase] = useState<any>(null)

  useEffect(() => {
    setSupabase(getSupabaseClient())
  }, [])

  useEffect(() => {
    if (!supabase) return
    const fetchTrades = async () => {
      const { data } = await supabase.from("trades").select("*").eq("status", "open").is("buyer_id", null)

      setTrades(data || [])
    }

    fetchTrades()
  }, [supabase])

  const handleBuy = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!supabase) return
    setError("")
    setLoading(true)

    try {
      const {
        data: { session },
      } = await supabase.auth.getSession()
      if (!session) return

      if (!selectedTrade) {
        throw new Error("Please select a trade")
      }

      const totalCost = selectedTrade.amount * selectedTrade.price_per_coin

      await supabase
        .from("trades")
        .update({
          buyer_id: session.user.id,
          status: "completed",
          completed_at: new Date().toISOString(),
        })
        .eq("id", selectedTrade.id)

      await supabase
        .from("users")
        .update({
          coin_balance: user.coin_balance + selectedTrade.amount,
        })
        .eq("id", session.user.id)

      setTradeId("")
      setSelectedTrade(null)
      onSuccess()
    } catch (err: any) {
      setError(err.message || "Purchase failed")
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleBuy} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-slate-300 mb-2">Select a Sell Order</label>
        <select
          value={selectedTrade?.id || ""}
          onChange={(e) => {
            const trade = trades.find((t) => t.id === e.target.value)
            setSelectedTrade(trade)
          }}
          className="w-full bg-slate-700 border border-slate-600 text-white rounded px-3 py-2"
        >
          <option value="">Choose a trade...</option>
          {trades.map((trade) => (
            <option key={trade.id} value={trade.id}>
              {trade.amount} coins @ ${trade.price_per_coin} each
            </option>
          ))}
        </select>
      </div>

      {selectedTrade && (
        <div className="bg-slate-700/50 p-4 rounded space-y-2">
          <div className="flex justify-between">
            <span className="text-slate-400">Amount</span>
            <span className="text-white font-bold">{selectedTrade.amount} coins</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-400">Price per Coin</span>
            <span className="text-white font-bold">${selectedTrade.price_per_coin}</span>
          </div>
          <div className="border-t border-slate-600 pt-2 flex justify-between">
            <span className="text-slate-300 font-bold">Total Cost</span>
            <span className="text-amber-400 font-bold">
              ${(selectedTrade.amount * selectedTrade.price_per_coin).toFixed(2)}
            </span>
          </div>
        </div>
      )}

      {error && <div className="bg-red-500/10 border border-red-500/50 text-red-400 p-3 rounded text-sm">{error}</div>}

      <Button
        type="submit"
        disabled={loading || !selectedTrade}
        className="w-full bg-green-500 hover:bg-green-600 text-white font-bold"
      >
        {loading ? "Processing..." : "Buy Coins"}
      </Button>
    </form>
  )
}
