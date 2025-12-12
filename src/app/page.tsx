"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { Play, RotateCcw, Settings, Clock, Flame, BookOpen, Video, Users, Plus, Hand } from "lucide-react"
import { cn } from "@/lib/utils"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Separator } from "@/components/ui/separator"
import { ActivityHeatmap } from "@/components/dashboard/activity-heatmap"
import { FocusTimer } from "@/components/dashboard/focus-timer"

export default function DashboardPage() {
  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex flex-col gap-1"
      >
        <h1 className="text-3xl font-bold tracking-tight text-white flex items-center gap-2">
          Welcome back, Alex!
        </h1>
        <p className="text-zinc-400">Computer Science · UC San Diego</p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

        {/* LEFT COLUMN - Focus Session Panel */}
        <div className="lg:col-span-2 space-y-6">
// ...
          {/* Focus Timer Component */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <FocusTimer />
          </motion.div>

          {/* Quick Actions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h2 className="text-lg font-bold text-white mb-4">Quick Actions</h2>
            <div className="grid grid-cols-3 gap-4">
              <QuickActionCard
                icon={BookOpen}
                label="View Study Reels"
                sub="See your timelapse clips"
                className="bg-indigo-500/10 text-indigo-200 hover:bg-indigo-500/20 border-indigo-500/20"
              />
              <QuickActionCard
                icon={Users}
                label="Find Study Buddies"
                sub="Find students in your major"
                className="bg-purple-500/10 text-purple-200 hover:bg-purple-500/20 border-purple-500/20"
              />
              <QuickActionCard
                icon={Plus}
                label="Add Classes"
                sub="Update your schedule"
                className="bg-emerald-500/10 text-emerald-200 hover:bg-emerald-500/20 border-emerald-500/20"
              />
            </div>
          </motion.div>

          {/* Classes List */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <h2 className="text-lg font-bold text-white mb-4">Your Classes</h2>
            <div className="flex gap-3">
              {["CSE 100", "MATH 20C", "COGS 9"].map((cls) => (
                <div key={cls} className="px-4 py-2 bg-muted rounded-lg text-sm font-semibold text-muted-foreground hover:bg-muted/80 hover:text-foreground cursor-pointer transition-colors border border-transparent hover:border-border">
                  {cls}
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* RIGHT COLUMN - Stats */}
        <div className="space-y-6">

          {/* Today's Progress Card (Black Glass) */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <Card className="pro-card border-white/10 bg-black/40 backdrop-blur-xl shadow-lg">
              <CardContent className="p-6">
                <h3 className="font-medium text-white mb-6">Today's Progress</h3>

                <div className="space-y-6">
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-white/10 rounded-xl backdrop-blur-sm shadow-inner border border-white/5">
                      <Clock className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <p className="text-xs text-zinc-400 uppercase tracking-wider font-semibold">Sessions</p>
                      <p className="text-3xl font-bold text-white">3</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-white/10 rounded-xl backdrop-blur-sm shadow-inner border border-white/5">
                      <Flame className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <p className="text-xs text-zinc-400 uppercase tracking-wider font-semibold">Minutes</p>
                      <p className="text-3xl font-bold text-white">75</p>
                    </div>
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-white/10 space-y-3">
                  <div className="flex justify-between text-xs font-medium text-zinc-400">
                    <span>Daily Goal: 4 sessions</span>
                    <span className="text-white">75%</span>
                  </div>
                  <div className="h-2 w-full bg-white/10 rounded-full overflow-hidden">
                    <div className="h-full bg-white w-[75%] shadow-[0_0_10px_rgba(255,255,255,0.5)]" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* General Stats Card */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
          >
            <Card className="pro-card border-white/10 bg-black/40 backdrop-blur-xl">
              <CardHeader>
                <CardTitle className="text-lg text-white">Your Stats</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-orange-500/10 rounded-full text-orange-400 border border-orange-500/20">
                    <Flame className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-sm text-zinc-400 font-medium">Current Streak</p>
                    <p className="text-2xl font-bold text-white">12 days</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-emerald-500/10 rounded-full text-emerald-400 border border-emerald-500/20">
                    <Play className="w-6 h-6 rotate-[-90deg]" />
                  </div>
                  <div>
                    <p className="text-sm text-zinc-400 font-medium">Total Hours</p>
                    <p className="text-2xl font-bold text-white">127h</p>
                  </div>
                </div>

                <div className="bg-orange-500/10 p-3 rounded-lg flex items-center gap-3 text-orange-300 text-sm font-medium border border-orange-500/20">
                  <Flame className="w-4 h-4 fill-orange-500 text-orange-500" />
                  Keep it up! You're on fire this week!
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* LeetCode Style Activity Calendar */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.7 }}
          >
            <ActivityHeatmap />
          </motion.div>

        </div>

      </div >
    </div >
  )
}

function QuickActionCard({ icon: Icon, label, sub, className }: any) {
  return (
    <div className={cn("p-4 rounded-xl border cursor-pointer hover:shadow-md transition-all duration-200", className)}>
      <Icon className="w-6 h-6 mb-3 opacity-90" />
      <div className="font-semibold text-white text-sm">{label}</div>
      <div className="text-xs text-zinc-400 mt-1">{sub}</div>
    </div>
  )
}
