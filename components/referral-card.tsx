"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Users, Copy, Check } from "lucide-react"

export default function ReferralCard({ user }: { user: any }) {
  const [copied, setCopied] = useState(false)

  const referralLink = `${typeof window !== "undefined" ? window.location.origin : ""}/signup?ref=${user?.referral_code}`

  const handleCopy = () => {
    navigator.clipboard.writeText(referralLink)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <Card className="bg-gradient-to-br from-slate-800 to-slate-900 border-blue-500/30 p-6">
      <div className="flex items-center gap-3 mb-4">
        <Users className="w-6 h-6 text-blue-400" />
        <h3 className="text-xl font-bold text-white">Referral Program</h3>
      </div>

      <div className="space-y-4">
        <div>
          <p className="text-sm text-slate-400 mb-2">Your Referral Code</p>
          <div className="bg-slate-700/50 p-3 rounded font-mono text-amber-400 text-center break-all">
            {user?.referral_code}
          </div>
        </div>

        <div>
          <p className="text-sm text-slate-400 mb-2">Share Link</p>
          <div className="bg-slate-700/50 p-3 rounded text-sm text-slate-300 break-all">{referralLink}</div>
        </div>

        <Button onClick={handleCopy} className="w-full bg-blue-500 hover:bg-blue-600 text-white font-bold gap-2">
          {copied ? (
            <>
              <Check className="w-4 h-4" />
              Copied!
            </>
          ) : (
            <>
              <Copy className="w-4 h-4" />
              Copy Link
            </>
          )}
        </Button>

        <p className="text-xs text-slate-400 text-center">Earn rewards when friends join using your code</p>
      </div>
    </Card>
  )
}
