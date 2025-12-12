"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import { toast } from "sonner"
import { Camera, Mail } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { AuthService } from "@/services/api"

export default function LoginPage() {
    const [loading, setLoading] = React.useState(false)
    const [email, setEmail] = React.useState("")
    const router = useRouter()

    const handleEmailLogin = async (e: React.FormEvent) => {
        e.preventDefault()
        setLoading(true)

        try {
            const { error } = await AuthService.signInWithEmail(email)
            if (error) throw error

            toast.success("Check your email", {
                description: "We sent you a login link. (Mock: Login successful)",
            })

            // For demo purposes, redirect immediately
            setTimeout(() => router.push("/"), 1000)
        } catch (error) {
            toast.error("Error", { description: "Could not sign in." })
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="min-h-screen w-full bg-black flex items-center justify-center p-4">
            <div className="w-full max-w-md space-y-8">
                <div className="text-center space-y-2">
                    <div className="mx-auto w-12 h-12 bg-white rounded-full flex items-center justify-center mb-4">
                        <Camera className="w-6 h-6 text-black" />
                    </div>
                    <h1 className="text-2xl font-bold text-white">Welcome to Clock-In</h1>
                    <p className="text-white/60">The Loop for Academic Performance.</p>
                </div>

                <Card className="glass-panel border-none bg-white/5">
                    <CardHeader>
                        <CardTitle className="text-white">Sign In</CardTitle>
                        <CardDescription className="text-white/40">Enter your university email to continue.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <form onSubmit={handleEmailLogin} className="space-y-4">
                            <div className="space-y-2">
                                <Input
                                    type="email"
                                    placeholder="student@university.edu"
                                    className="bg-white/5 border-white/10 text-white"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                />
                            </div>
                            <Button type="submit" className="w-full bg-white text-black hover:bg-white/90" disabled={loading}>
                                {loading ? "Sending Link..." : "Sign in with Email"}
                            </Button>
                        </form>

                        <div className="relative">
                            <div className="absolute inset-0 flex items-center">
                                <span className="w-full border-t border-white/10" />
                            </div>
                            <div className="relative flex justify-center text-xs uppercase">
                                <span className="bg-black px-2 text-white/40">Or continue with</span>
                            </div>
                        </div>

                        <Button
                            variant="outline"
                            className="w-full bg-transparent border-white/10 text-white hover:bg-white/5"
                            onClick={() => AuthService.signInWithGoogle()}
                        >
                            <svg className="mr-2 h-4 w-4" aria-hidden="true" focusable="false" data-prefix="fab" data-icon="google" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 488 512"><path fill="currentColor" d="M488 261.8C488 403.3 391.1 504 248 504 110.8 504 0 393.2 0 256S110.8 8 248 8c66.8 0 123 24.5 166.3 64.9l-67.5 64.9C258.5 52.6 94.3 116.6 94.3 256c0 86.5 69.1 156.6 153.7 156.6 98.2 0 135-70.4 140.8-106.9H248v-85.3h236.1c2.3 12.7 3.9 24.9 3.9 41.4z"></path></svg>
                            Google
                        </Button>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}
