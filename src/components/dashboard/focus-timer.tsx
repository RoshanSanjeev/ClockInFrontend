"use client"

import * as React from "react"
import { Timer, Watch, ChevronDown, Info, Trash2, Plus, Play, Pause, RotateCcw } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import {
    Tooltip,
    TooltipContent,
    TooltipProvider,
    TooltipTrigger,
} from "@/components/ui/tooltip"

export function FocusTimer() {
    const [mode, setMode] = React.useState<"timer" | "stopwatch">("timer")
    const [isPlaying, setIsPlaying] = React.useState(false)
    const [preset, setPreset] = React.useState("pomodoro")
    const videoRef = React.useRef<HTMLVideoElement>(null)

    React.useEffect(() => {
        if (isPlaying) {
            // Start Camera
            navigator.mediaDevices.getUserMedia({ video: true })
                .then(stream => {
                    if (videoRef.current) {
                        videoRef.current.srcObject = stream
                        videoRef.current.play()
                    }
                })
                .catch(err => console.error("Error accessing camera:", err))
        } else {
            // Stop Camera
            if (videoRef.current && videoRef.current.srcObject) {
                const tracks = (videoRef.current.srcObject as MediaStream).getTracks()
                tracks.forEach(track => track.stop())
                videoRef.current.srcObject = null
            }
        }
    }, [isPlaying])

    return (
        <div className="w-full max-w-none pro-card p-6 border-white/10 bg-black/40 backdrop-blur-xl relative overflow-hidden group hover:shadow-2xl transition-all duration-500 min-h-[520px] flex flex-col">
            {/* Background Camera Feed (Subtle Overlay) */}
            <video
                ref={videoRef}
                className={cn(
                    "absolute inset-0 w-full h-full object-cover transition-opacity duration-700",
                    isPlaying ? "opacity-50" : "opacity-0"
                )}
                muted
                playsInline
            />
            {/* Overlay Gradient to keep text readable but show video */}
            <div className={cn("absolute inset-0 bg-gradient-to-t from-black/90 via-black/60 to-black/20 pointer-events-none transition-opacity duration-700", isPlaying ? "opacity-100" : "opacity-0")} />

            <div className="relative z-10 flex flex-col flex-1 h-full justify-between">
                <div>
                    {/* Toggle Segmented Control */}
                    <div className="flex p-1 bg-white/5 rounded-xl mb-6 border border-white/5">
                        <button
                            onClick={() => setMode("timer")}
                            className={cn(
                                "flex-1 flex items-center justify-center gap-2 py-2 text-sm font-medium rounded-lg transition-all duration-200",
                                mode === "timer"
                                    ? "bg-white/10 text-white shadow-sm font-semibold"
                                    : "text-zinc-500 hover:text-zinc-300 hover:bg-white/5"
                            )}
                        >
                            <Timer className="w-4 h-4" />
                            Focus Timer
                        </button>
                        <button
                            onClick={() => setMode("stopwatch")}
                            className={cn(
                                "flex-1 flex items-center justify-center gap-2 py-2 text-sm font-medium rounded-lg transition-all duration-200",
                                mode === "stopwatch"
                                    ? "bg-white/10 text-white shadow-sm font-semibold"
                                    : "text-zinc-500 hover:text-zinc-300 hover:bg-white/5"
                            )}
                        >
                            <Watch className="w-4 h-4" />
                            Stopwatch
                        </button>
                    </div>

                    {/* Timer Display */}
                    <div className="text-center mb-8 relative">
                        <div className="text-7xl font-mono font-bold tracking-tighter text-white tabular-nums drop-shadow-2xl filter">
                            25:00
                        </div>
                        <div className="text-zinc-400 text-sm font-medium mt-2 flex items-center justify-center gap-2">
                            {isPlaying ? (
                                <span className="flex items-center gap-2 text-red-400 animate-pulse">
                                    <span className="w-2 h-2 rounded-full bg-red-500" />
                                    Recording Timelapse...
                                </span>
                            ) : (
                                <>
                                    <span className="w-2 h-2 rounded-full bg-emerald-500" />
                                    Focus Session
                                </>
                            )}
                        </div>
                    </div>

                    {/* Controls */}
                    <div className="flex justify-center gap-4 mb-8">
                        <Button
                            size="icon"
                            variant="outline"
                            className="h-14 w-14 rounded-2xl border-white/10 bg-white/5 text-zinc-400 hover:bg-white/10 hover:text-white"
                            onClick={() => { }}
                        >
                            <RotateCcw className="w-5 h-5" />
                        </Button>

                        <Button
                            size="lg"
                            className="h-14 px-8 rounded-2xl bg-white text-black hover:bg-zinc-200 shadow-lg shadow-white/5 transition-all hover:scale-105 active:scale-95"
                            onClick={() => setIsPlaying(!isPlaying)}
                        >
                            {isPlaying ? (
                                <Pause className="w-6 h-6 fill-current" />
                            ) : (
                                <Play className="w-6 h-6 fill-current ml-1" />
                            )}
                        </Button>
                    </div>
                </div>

                {/* Preset Selection (Matching Reference) */}
                <div className="space-y-4 pt-6 border-t border-white/10 mt-auto">
                    <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-zinc-400">Select Preset</span>
                        <Select value={preset} onValueChange={setPreset}>
                            <SelectTrigger className="w-[180px] h-9 text-xs bg-white/5 border-white/10 text-white">
                                <SelectValue placeholder="Select preset" />
                            </SelectTrigger>
                            <SelectContent align="end" className="w-[280px] bg-zinc-950 border-white/10 text-white">
                                <div className="px-2 py-1.5 text-xs font-semibold text-zinc-500">
                                    Presets
                                </div>
                                <PresetItem
                                    value="pomodoro"
                                    title="Classic Pomodoro"
                                    detail="25m • 5m • 15m"
                                />
                                <PresetItem
                                    value="extended"
                                    title="Extended Focus"
                                    detail="50m • 10m • 30m"
                                    onDelete={() => { }}
                                />
                                <PresetItem
                                    value="quick"
                                    title="Quick Sessions"
                                    detail="15m • 3m • 10m"
                                    onDelete={() => { }}
                                />
                                <PresetItem
                                    value="deep"
                                    title="Deep Work"
                                    detail="90m • 15m • 45m"
                                    onDelete={() => { }}
                                />
                                <div className="p-1 mt-1 border-t border-white/10">
                                    <Button
                                        variant="ghost"
                                        size="sm"
                                        className="w-full justify-start text-xs h-8 font-normal text-zinc-400 hover:text-white hover:bg-white/10"
                                    >
                                        <Plus className="w-3 h-3 mr-2" />
                                        Add Custom Preset
                                    </Button>
                                </div>
                            </SelectContent>
                        </Select>
                    </div>

                    {/* Deep Focus Info */}
                    <div className="flex items-start gap-3 p-3 rounded-lg bg-indigo-500/10 border border-indigo-500/20">
                        <Info className="w-4 h-4 text-indigo-400 mt-0.5 shrink-0" />
                        <div className="space-y-0.5">
                            <div className="text-xs font-semibold text-indigo-300">
                                Deep Focus Mode
                            </div>
                            <p className="text-[10px] text-indigo-300/70 leading-relaxed">
                                Blocks distracting notifications and apps during your session.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

function PresetItem({ value, title, detail, onDelete }: { value: string, title: string, detail: string, onDelete?: () => void }) {
    return (
        <SelectItem
            value={value}
            className="py-2.5 focus:bg-muted cursor-pointer"
        >
            <div className="flex items-center justify-between w-full group">
                <div className="flex flex-col text-left gap-0.5">
                    <span className="text-sm font-medium">{title}</span>
                    <span className="text-[10px] text-muted-foreground">{detail}</span>
                </div>
                {onDelete && (
                    <div
                        role="button"
                        onClick={(e) => {
                            e.preventDefault()
                            e.stopPropagation()
                            onDelete()
                        }}
                        className="opacity-0 group-hover:opacity-100 p-1 hover:bg-destructive/10 rounded-md transition-all text-muted-foreground hover:text-destructive"
                    >
                        <Trash2 className="w-3 h-3" />
                    </div>
                )}
            </div>
        </SelectItem>
    )
}
