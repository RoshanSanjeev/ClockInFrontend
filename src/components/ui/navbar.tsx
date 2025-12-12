"use client"

import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import { Home, Zap, MessageSquare, User } from "lucide-react"
import { cn } from "@/lib/utils"

export function Navbar() {
    const pathname = usePathname()

    const navItems = [
        { href: "/", label: "Home", icon: Home },
        { href: "/feed", label: "Feed", icon: Zap },
        { href: "/messages", label: "Messages", icon: MessageSquare },
        { href: "/portfolio", label: "Profile", icon: User },
    ]

    return (
        <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-black/40 backdrop-blur-md px-6 py-3 flex items-center justify-between">
            <div className="flex items-center gap-3">
                <div className="relative w-10 h-10 overflow-hidden rounded-xl border border-white/10 shadow-lg shadow-indigo-500/20">
                    <Image
                        src="/logo.png"
                        alt="Clock-In Logo"
                        fill
                        className="object-cover"
                    />
                </div>
                <span className="font-bold text-xl tracking-tight text-white">Clock-In</span>
            </div>

            <nav className="flex items-center gap-1 md:gap-2">
                {navItems.map((item) => {
                    const isActive = pathname === item.href
                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={cn(
                                "flex items-center gap-2 text-sm font-medium transition-all px-3 py-2 rounded-md hover:bg-white/5",
                                isActive ? "text-white bg-white/10 font-semibold" : "text-zinc-400 hover:text-white"
                            )}
                        >
                            <item.icon className="w-4 h-4" />
                            <span className="hidden md:inline">{item.label}</span>
                        </Link>
                    )
                })}
            </nav>

            <div className="w-8 h-8 rounded-full bg-muted border border-white/10" />
        </header>
    )
}
