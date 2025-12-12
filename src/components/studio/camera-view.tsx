"use client"

import * as React from "react"
import { AlertCircle, Camera, CameraOff, RefreshCw } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"

export function CameraView({
    isRecording,
    onStreamReady,
}: {
    isRecording: boolean
    onStreamReady?: (stream: MediaStream) => void
}) {
    const videoRef = React.useRef<HTMLVideoElement>(null)
    const [hasPermission, setHasPermission] = React.useState<boolean | null>(null)
    const [error, setError] = React.useState<string | null>(null)
    const [facingMode, setFacingMode] = React.useState<"user" | "environment">("user")

    const startCamera = React.useCallback(async () => {
        try {
            const stream = await navigator.mediaDevices.getUserMedia({
                video: {
                    facingMode: facingMode,
                    width: { ideal: 1920 },
                    height: { ideal: 1080 },
                    aspectRatio: { ideal: 9 / 16 }, // Portrait preference
                },
                audio: false,
            })

            if (videoRef.current) {
                videoRef.current.srcObject = stream
            }

            setHasPermission(true)
            setError(null)
            onStreamReady?.(stream)
        } catch (err) {
            console.error("Camera error:", err)
            setHasPermission(false)
            setError("Camera access is required for the Lens-Lock Protocol.")
        }
    }, [facingMode, onStreamReady])

    React.useEffect(() => {
        startCamera()

        return () => {
            // Cleanup stream
            if (videoRef.current && videoRef.current.srcObject) {
                const stream = videoRef.current.srcObject as MediaStream
                stream.getTracks().forEach((track) => track.stop())
            }
        }
    }, [startCamera])

    const toggleCamera = () => {
        setFacingMode((prev) => (prev === "user" ? "environment" : "user"))
    }

    return (
        <div className="absolute inset-0 z-0 bg-black">
            {/* Video Feed */}
            <video
                ref={videoRef}
                autoPlay
                playsInline
                muted
                className={`h-full w-full object-cover transition-opacity duration-700 ${hasPermission ? "opacity-100" : "opacity-0"
                    } ${isRecording ? "brightness-100" : "brightness-[0.8] grayscale-[0.3]"}`}
            />

            {/* Permission State */}
            {hasPermission === false && (
                <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
                    <div className="mb-4 rounded-full bg-destructive/10 p-4">
                        <CameraOff className="h-10 w-10 text-destructive" />
                    </div>
                    <h3 className="mb-2 text-xl font-bold">Lens Locked</h3>
                    <p className="mb-6 text-sm text-muted-foreground">
                        {error || "Please allow camera access to start your session."}
                    </p>
                    <Button onClick={startCamera} variant="outline" className="gap-2">
                        <RefreshCw className="h-4 w-4" />
                        Retry Access
                    </Button>
                </div>
            )}

            {/* Loading State */}
            {hasPermission === null && (
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-black">
                    <div className="animate-pulse text-muted-foreground">Initializing Lens...</div>
                </div>
            )}

            {/* Reverse Camera Button (Mobile only logic usually, but here just visual) */}
            {hasPermission && !isRecording && (
                <Button
                    size="icon"
                    variant="ghost"
                    onClick={toggleCamera}
                    className="absolute right-4 top-4 z-20 text-white/50 hover:bg-white/10 hover:text-white"
                >
                    <RefreshCw className="h-5 w-5" />
                </Button>
            )}
        </div>
    )
}
