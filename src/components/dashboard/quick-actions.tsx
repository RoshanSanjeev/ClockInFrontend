"use client"

import Link from "next/link"
import { Film, Users, Plus, BookOpen } from "lucide-react"
import { Card } from "@/components/ui/card"

export function QuickActions() {
    const actions = [
        {
            label: "Find Study Buddies",
            sub: "Connect with classmates",
            icon: Users,
            href: "/feed",
            color: "bg-purple-500/10 text-purple-400 border-purple-500/20",
        },
        {
            label: "Add Classes",
            sub: "Update your schedule",
            icon: Plus,
            href: "#",
            color: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
        },
    ]

    return (
        <div className="flex gap-3 overflow-x-auto pb-4 no-scrollbar">
            {actions.map((action) => (
                <Link key={action.label} href={action.href} className="min-w-[160px] flex-1">
                    <Card className={`h-full p-4 border glass-panel hover:bg-white/5 transition-colors flex flex-col gap-3 ${action.color}`}>
                        <action.icon className="w-6 h-6" />
                        <div>
                            <h3 className="font-semibold text-sm leading-tight mb-1">{action.label}</h3>
                            <p className="text-[10px] opacity-70 leading-tight">{action.sub}</p>
                        </div>
                    </Card>
                </Link>
            ))}
        </div>
    )
}
