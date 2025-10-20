"use client"

import { useEffect, useState } from "react"
import { getSupabaseClient } from "@/lib/supabase-client"
import { Card } from "@/components/ui/card"

export default function TradesList({ user }: { user: any }) {
  const [myTrades, setMyTrades] = useState<any[]>([])
  const [supabase, setSupabase] = useState<any>(null)

  useEffect(() => {
    setSupabase(getSupabaseClient())
  }, [])

  useEffect(() => {
    if (!supabase) return
    const fetchTrades = async () => {
      const { data } = await supabase
        .from("trades")
        .select("*")
        .or(`seller_id.eq.${user.id},buyer_id.eq.${user.id}`)
        .order("created_at", { ascending: false })

      setMyTrades(data || [])
    }

    fetchTrades()
  }, [user.id, supabase])

  return (
    <Card className="bg-slate-800 border-slate-700 p-6">
      <h3 className="text-lg font-bold text-white mb-4">My Trades</h3>

      <div className="space-y-3 max-h-96 overflow-y-auto">
        {myTrades.length === 0 ? (
          <p className="text-slate-400 text-sm">No trades yet</p>
        ) : (
          myTrades.map((trade) => (
            <div key={trade.id} className="bg-slate-700/50 p-3 rounded text-sm">
              <div className="flex justify-between items-start mb-2">
                <span className={`font-bold ${trade.seller_id === user.id ? "text-orange-400" : "text-green-400"}`}>
                  {trade.seller_id === user.id ? "SELL" : "BUY"}
                </span>
                <span
                  className={`px-2 py-1 rounded text-xs font-bold ${
                    trade.status === "completed"
                      ? "bg-green-500/20 text-green-400"
                      : trade.status === "open"
                        ? "bg-blue-500/20 text-blue-400"
                        : "bg-red-500/20 text-red-400"
                  }`}
                >
                  {trade.status}
                </span>
              </div>
              <div className="text-slate-300">
                <p>
                  {trade.amount} coins @ ${trade.price_per_coin}
                </p>
                <p className="text-xs text-slate-400 mt-1">{new Date(trade.created_at).toLocaleDateString()}</p>
              </div>
            </div>
          ))
        )}
      </div>
    </Card>
  )
}
