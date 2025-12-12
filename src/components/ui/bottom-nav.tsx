"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { motion } from "framer-motion"
import { Camera, Layers, User, MessageCircle, House } from "lucide-react"

import { cn } from "@/lib/utils"

export function BottomNav() {
  const pathname = usePathname()

  const items = [
    {
      href: "/",
      icon: House,
      label: "Home",
    },
    {
      href: "/feed",
      icon: Layers,
      label: "Feed",
    },
    {
      href: "/messages",
      icon: MessageCircle,
      label: "Messages",
    },
    {
      href: "/portfolio",
      icon: User,
      label: "Profile",
    },
  ]

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 flex justify-center p-4">
      <nav className="glass-panel flex items-center justify-around rounded-full px-6 py-3 w-full max-w-[350px]">
        {items.map((item) => {
          const isActive = pathname === item.href

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "relative flex flex-col items-center justify-center transition-colors",
                isActive ? "text-primary" : "text-muted-foreground hover:text-foreground"
              )}
            >
              {isActive && (
                <motion.div
                  layoutId="nav-indicator"
                  className="absolute -top-3 h-1 w-1 rounded-full bg-primary"
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
              <item.icon className={cn("h-6 w-6")} />
              <span className="sr-only">{item.label}</span>
            </Link>
          )
        })}
      </nav>
    </div>
  )
}
