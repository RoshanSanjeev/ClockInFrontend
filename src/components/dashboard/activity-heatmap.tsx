"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { Card, CardContent } from "@/components/ui/card"
import { cn } from "@/lib/utils"

// Generate last 30 days (approx 5 weeks for full grid)
const generateDates = () => {
    const dates = []
    const today = new Date()
    // Generate 5 weeks worth of data (35 days) to ensure the grid looks complete horizontally
    for (let i = 34; i >= 0; i--) {
        const d = new Date(today)
        d.setDate(d.getDate() - i)
        dates.push(d)
    }
    return dates
}

export function ActivityHeatmap() {
    const dates = React.useMemo(() => generateDates(), [])

    // Simulate data: Random interactions
    // In a real app, this would come from a database
    const getActivityLevel = (date: Date) => {
        // Mock logic: Weekdays have more activity, some random gaps
        const day = date.getDay()
        const isWeekend = day === 0 || day === 6
        const random = Math.random()

        if (isWeekend && random > 0.3) return 0
        if (random > 0.8) return 4 // High
        if (random > 0.6) return 3
        if (random > 0.4) return 2
        if (random > 0.2) return 1
        return 0
    }

    // ... imports remain the same but ensure they point to valid paths

    const getColor = (level: number) => {
        switch (level) {
            case 0: return "bg-white/5 hover:bg-white/10"
            case 1: return "bg-emerald-900/40 border border-emerald-500/20"
            case 2: return "bg-emerald-700/60 border border-emerald-500/40"
            case 3: return "bg-emerald-500/80 border border-emerald-400/50 shadow-[0_0_8px_rgba(16,185,129,0.4)]"
            case 4: return "bg-emerald-400 border border-emerald-300 shadow-[0_0_12px_rgba(52,211,153,0.6)]"
            default: return "bg-white/5"
        }
    }

    return (
        <Card className="w-full pro-card border-white/10 bg-black/40 backdrop-blur-xl text-white">
            <CardContent className="p-6">
                <div className="flex justify-between items-end mb-4">
                    <span className="text-base font-semibold text-white">Activity Streak</span>
                    <span className="text-xs text-zinc-400">Last 30 days</span>
                </div>

                {/* Heatmap Grid - Overflow Handling */}
                <div className="w-full overflow-x-auto pb-2 scrollbar-thin scrollbar-thumb-white/10 scrollbar-track-transparent">
                    <div className="flex gap-1 min-w-max">
                        {Array.from({ length: 5 }).map((_, weekIndex) => (
                            <div key={weekIndex} className="flex flex-col gap-1">
                                {Array.from({ length: 7 }).map((_, dayIndex) => {
                                    const dateIndex = weekIndex * 7 + dayIndex
                                    const date = dates[dateIndex]
                                    if (!date) return <div key={dayIndex} className="w-2.5 h-2.5" />

                                    const activity = getActivityLevel(date)

                                    return (
                                        <TooltipProvider key={date.toISOString()}>
                                            <Tooltip delayDuration={0}>
                                                <TooltipTrigger asChild>
                                                    <motion.div
                                                        initial={{ opacity: 0 }}
                                                        animate={{ opacity: 1 }}
                                                        transition={{ delay: dateIndex * 0.0005 }} // Faster animation
                                                        className={cn("w-3 h-3 rounded-[2px] cursor-pointer transition-all", getColor(activity))}
                                                    />
                                                </TooltipTrigger>
                                                <TooltipContent className="bg-zinc-950 border-white/10 text-white text-xs">
                                                    {date.toLocaleDateString()} - {activity === 0 ? "No study" : `${activity} hrs`}
                                                </TooltipContent>
                                            </Tooltip>
                                        </TooltipProvider>
                                    )
                                })}
                            </div>
                        ))}
                    </div>
                </div>
            </CardContent>
        </Card>
    )
}
