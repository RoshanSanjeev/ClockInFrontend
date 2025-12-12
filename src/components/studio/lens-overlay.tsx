"use client"

import * as React from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Play, Square, Settings2, Music2 } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Slider } from "@/components/ui/slider"
import { cn } from "@/lib/utils"

interface LensOverlayProps {
    isRecording: boolean
    onToggleRecording: () => void
    duration: number // in seconds
    elapsed: number
}

export function LensOverlay({
    isRecording,
    onToggleRecording,
    duration,
    elapsed,
}: LensOverlayProps) {
    const [focusMode, setFocusMode] = React.useState<"pomodoro" | "deep">("pomodoro")

    const formatTime = (seconds: number) => {
        const mins = Math.floor(seconds / 60)
        const secs = seconds % 60
        return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`
    }

    const remaining = Math.max(0, duration - elapsed)
    const progress = (elapsed / duration) * 100

    return (
        <div className="absolute inset-0 z-10 flex flex-col justify-between p-6 pointer-events-none">
            {/* Top Bar */}
            <div className="flex justify-between items-start pointer-events-auto">
                <div className="glass-panel rounded-full px-3 py-1 flex items-center gap-2">
                    <div className={`w-2 h-2 rounded-full ${isRecording ? "bg-red-500 animate-pulse" : "bg-white/50"}`} />
                    <span className="text-xs font-medium tracking-wide uppercase text-white/80">
                        {isRecording ? "REC" : "Standby"}
                    </span>
                </div>

                {!isRecording && (
                    <Button size="icon" variant="ghost" className="text-white hover:bg-white/10">
                        <Settings2 className="w-5 h-5" />
                    </Button>
                )}
            </div>

            {/* Center Focus (Timer) */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center w-full">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={isRecording ? "timer-active" : "timer-idle"}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        className="flex flex-col items-center"
                    >
                        <div className={cn(
                            "font-mono font-bold tracking-tighter text-white drop-shadow-2xl transition-all",
                            isRecording ? "text-6xl md:text-8xl" : "text-5xl md:text-7xl opacity-80"
                        )}>
                            {formatTime(remaining)}
                        </div>
                        {isRecording && (
                            <div className="mt-4 w-32 h-1 bg-white/20 rounded-full overflow-hidden">
                                <motion.div
                                    className="h-full bg-red-500"
                                    initial={{ width: "0%" }}
                                    animate={{ width: `${progress}%` }}
                                    transition={{ ease: "linear" }}
                                />
                            </div>
                        )}
                    </motion.div>
                </AnimatePresence>
            </div>

            {/* Bottom Controls */}
            <div className="flex flex-col items-center gap-6 pointer-events-auto mb-16">
                {!isRecording && (
                    <div className="glass-panel flex gap-1 p-1 rounded-full">
                        <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => setFocusMode("pomodoro")}
                            className={cn("rounded-full px-4 text-xs", focusMode === "pomodoro" ? "bg-white text-black" : "text-white hover:bg-white/10")}
                        >
                            Pomodoro
                        </Button>
                        <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => setFocusMode("deep")}
                            className={cn("rounded-full px-4 text-xs", focusMode === "deep" ? "bg-white text-black" : "text-white hover:bg-white/10")}
                        >
                            Deep Work
                        </Button>
                    </div>
                )}

                {/* Shutter Button */}
                <button
                    onClick={onToggleRecording}
                    className="group relative flex items-center justify-center"
                >
                    <div className={cn(
                        "w-20 h-20 rounded-full border-4 border-white transition-all duration-300 flex items-center justify-center",
                        isRecording ? "border-red-500 bg-red-500/20 scale-110" : "border-white hover:scale-105"
                    )}>
                        <div className={cn(
                            "rounded-full transition-all duration-300",
                            isRecording ? "w-8 h-8 bg-red-500 rounded-sm" : "w-16 h-16 bg-white"
                        )} />
                    </div>
                </button>

                {/* DJ Mode / Additional */}
                {!isRecording && (
                    <Button variant="ghost" size="sm" className="text-white/60 hover:text-white gap-2">
                        <Music2 className="w-4 h-4" />
                        <span>Soundscapes</span>
                    </Button>
                )}
            </div>
        </div>
    )
}
