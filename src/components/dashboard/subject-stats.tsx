"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { motion } from "framer-motion"

export function SubjectStats() {
    const data = [
        { subject: "CSE 100", hours: 45, color: "bg-emerald-500" },
        { subject: "MATH 20C", hours: 32, color: "bg-blue-500" },
        { subject: "COGS 9", hours: 18, color: "bg-purple-500" },
        { subject: "PHYS 2A", hours: 12, color: "bg-orange-500" },
    ]

    const total = data.reduce((acc, curr) => acc + curr.hours, 0)

    return (
        <Card className="glass-panel border-none">
            <CardHeader>
                <CardTitle className="text-sm font-medium text-white/80">Subject Breakdown</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                {data.map((item, index) => (
                    <div key={item.subject} className="space-y-1">
                        <div className="flex justify-between text-xs">
                            <span className="font-medium text-white">{item.subject}</span>
                            <span className="text-white/60">{item.hours}h ({Math.round((item.hours / total) * 100)}%)</span>
                        </div>
                        <div className="h-2 w-full bg-white/10 rounded-full overflow-hidden">
                            <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: `${(item.hours / total) * 100}%` }}
                                transition={{ duration: 1, delay: index * 0.1 }}
                                className={`h-full ${item.color}`}
                            />
                        </div>
                    </div>
                ))}
            </CardContent>
        </Card>
    )
}
