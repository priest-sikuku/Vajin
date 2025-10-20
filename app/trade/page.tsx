"use client"

import { useEffect, useState } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { createBrowserClient } from "@supabase/ssr"
import Header from "@/components/header"
import SellForm from "@/components/sell-form"
import BuyForm from "@/components/buy-form"
import TradesList from "@/components/trades-list"
import { Card } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export const dynamic = "force-dynamic"

export default function TradePage() {
  const [user, setUser] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState("buy")
  const router = useRouter()
  const searchParams = useSearchParams()

  useEffect(() => {
    const tab = searchParams.get("tab")
    if (tab) setActiveTab(tab)
  }, [searchParams])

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
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <Card className="bg-slate-800 border-slate-700">
              <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
                <TabsList className="w-full bg-slate-700 border-b border-slate-600 rounded-none">
                  <TabsTrigger value="buy" className="flex-1">
                    Buy Coins
                  </TabsTrigger>
                  <TabsTrigger value="sell" className="flex-1">
                    Sell Coins
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="buy" className="p-6">
                  <BuyForm user={user} onSuccess={() => window.location.reload()} />
                </TabsContent>

                <TabsContent value="sell" className="p-6">
                  <SellForm user={user} onSuccess={() => window.location.reload()} />
                </TabsContent>
              </Tabs>
            </Card>
          </div>

          <div>
            <TradesList user={user} />
          </div>
        </div>
      </main>
    </div>
  )
}
