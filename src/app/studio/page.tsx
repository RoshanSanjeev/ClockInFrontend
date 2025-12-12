"use client"

import * as React from "react"
import { toast } from "sonner"
import { CameraView } from "@/components/studio/camera-view"
import { LensOverlay } from "@/components/studio/lens-overlay"
import { SessionService } from "@/services/api"

export default function StudioPage() {
    const [isRecording, setIsRecording] = React.useState(false)
    const [elapsed, setElapsed] = React.useState(0)
    const timerRef = React.useRef<NodeJS.Timeout | null>(null)

    // Default durability 25 minutes
    const DURATION = 25 * 60

    const handleToggleRecording = () => {
        if (isRecording) {
            // Stop Recording
            stopRecording()
        } else {
            // Start Recording
            startRecording()
        }
    }

    const startRecording = () => {
        setIsRecording(true)
        setElapsed(0)

        toast.message("Lens Locked", {
            description: "Recording started. Good luck.",
        })

        timerRef.current = setInterval(() => {
            setElapsed((prev) => {
                if (prev >= DURATION) {
                    stopRecording()
                    return prev
                }
                return prev + 1
            })
        }, 1000)
    }

    const stopRecording = async () => {
        setIsRecording(false)
        if (timerRef.current) {
            clearInterval(timerRef.current)
            timerRef.current = null
        }

        if (elapsed > 60) {
            toast.loading("Saving session...", { id: "save-session" })

            // Mock: create a dummy blob
            const blob = new Blob(["video data"], { type: "video/webm" })

            // Call service
            // In real app, we would get the actual blob from the CameraView component
            // const { error } = await SessionService.uploadRecording("new_session_id", blob)

            setTimeout(() => {
                toast.success("Session Complete", {
                    id: "save-session",
                    description: "Your timelapse has been saved to your portfolio.",
                })
            }, 1000)

        } else {
            toast("Session Cancelled", {
                description: "Session was too short to save.",
            })
        }
    }

    React.useEffect(() => {
        return () => {
            if (timerRef.current) clearInterval(timerRef.current)
        }
    }, [])

    return (
        <div className="relative h-full w-full bg-black overflow-hidden">
            <CameraView isRecording={isRecording} />
            <LensOverlay
                isRecording={isRecording}
                onToggleRecording={handleToggleRecording}
                duration={DURATION}
                elapsed={elapsed}
            />
        </div>
    )
}
