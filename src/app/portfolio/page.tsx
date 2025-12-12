"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { Settings, Clock, Flame, Trophy, Calendar } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Card, CardContent } from "@/components/ui/card"

export default function PortfolioPage() {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-4xl mx-auto space-y-8"
        >
            {/* Header Profile Card */}
            <div className="pro-card border-white/10 bg-black/40 backdrop-blur-xl rounded-2xl p-8 shadow-lg flex justify-between items-start">
                <div className="flex gap-6 items-center">
                    <Avatar className="w-24 h-24 bg-indigo-500/20 text-indigo-300 border-4 border-black/50 shadow-2xl">
                        <AvatarFallback className="text-3xl font-bold">AC</AvatarFallback>
                    </Avatar>
                    <div className="space-y-1">
                        <h1 className="text-3xl font-bold text-white">Alex Chen</h1>
                        <p className="text-lg text-zinc-400 font-medium">Computer Science</p>
                        <p className="text-sm text-zinc-500">UC San Diego</p>
                    </div>
                </div>
                <Button variant="outline" size="icon" className="text-zinc-400 hover:text-white border-white/10 hover:bg-white/10 bg-white/5">
                    <Settings className="w-5 h-5" />
                </Button>
            </div>

            {/* Global Stats */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <Card className="pro-card border-white/10 bg-black/40 backdrop-blur-xl shadow-lg hover:shadow-xl hover:bg-black/50 transition-all cursor-pointer">
                    <CardContent className="p-6 flex flex-col items-center justify-center text-center space-y-2">
                        <div className="p-3 bg-orange-500/10 rounded-full text-orange-400 mb-2 border border-orange-500/20">
                            <Flame className="w-6 h-6" />
                        </div>
                        <span className="text-3xl font-bold text-white">12</span>
                        <span className="text-xs text-zinc-500 uppercase tracking-wider font-semibold">Current Streak</span>
                    </CardContent>
                </Card>

                <Card className="pro-card border-white/10 bg-black/40 backdrop-blur-xl shadow-lg hover:shadow-xl hover:bg-black/50 transition-all cursor-pointer">
                    <CardContent className="p-6 flex flex-col items-center justify-center text-center space-y-2">
                        <div className="p-3 bg-indigo-500/10 rounded-full text-indigo-400 mb-2 border border-indigo-500/20">
                            <Clock className="w-6 h-6" />
                        </div>
                        <span className="text-3xl font-bold text-white">75m</span>
                        <span className="text-xs text-zinc-500 uppercase tracking-wider font-semibold">Today's Focus</span>
                    </CardContent>
                </Card>

                <Card className="pro-card border-white/10 bg-black/40 backdrop-blur-xl shadow-lg hover:shadow-xl hover:bg-black/50 transition-all cursor-pointer">
                    <CardContent className="p-6 flex flex-col items-center justify-center text-center space-y-2">
                        <div className="p-3 bg-emerald-500/10 rounded-full text-emerald-400 mb-2 border border-emerald-500/20">
                            <Trophy className="w-6 h-6" />
                        </div>
                        <span className="text-3xl font-bold text-white">Top 5%</span>
                        <span className="text-xs text-zinc-500 uppercase tracking-wider font-semibold">Global Rank</span>
                    </CardContent>
                </Card>

                <Card className="pro-card border-white/10 bg-black/40 backdrop-blur-xl shadow-lg hover:shadow-xl hover:bg-black/50 transition-all cursor-pointer">
                    <CardContent className="p-6 flex flex-col items-center justify-center text-center space-y-2">
                        <div className="p-3 bg-blue-500/10 rounded-full text-blue-400 mb-2 border border-blue-500/20">
                            <Calendar className="w-6 h-6" />
                        </div>
                        <span className="text-3xl font-bold text-white">127h</span>
                        <span className="text-xs text-zinc-500 uppercase tracking-wider font-semibold">Total Focus</span>
                    </CardContent>
                </Card>
            </div>
        </motion.div>
    )
}
