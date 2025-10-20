"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { TrendingUp } from "lucide-react"

export default function TradeCard({ user }: { user: any }) {
  return (
    <Card className="bg-gradient-to-br from-slate-800 to-slate-900 border-green-500/30 p-6">
      <div className="flex items-center gap-3 mb-4">
        <TrendingUp className="w-6 h-6 text-green-400" />
        <h3 className="text-xl font-bold text-white">P2P Trading</h3>
      </div>

      <div className="space-y-4">
        <div className="text-center">
          <p className="text-slate-400 mb-2">Buy and sell coins</p>
          <p className="text-2xl font-bold text-green-400">Peer-to-Peer</p>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <Link href="/trade?tab=buy">
            <Button className="w-full bg-green-500 hover:bg-green-600 text-white font-bold">Buy</Button>
          </Link>
          <Link href="/trade?tab=sell">
            <Button className="w-full bg-orange-500 hover:bg-orange-600 text-white font-bold">Sell</Button>
          </Link>
        </div>

        <p className="text-xs text-slate-400 text-center">Set your own prices and trade with other users</p>
      </div>
    </Card>
  )
}
