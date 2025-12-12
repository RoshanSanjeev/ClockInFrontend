"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { Search, UserPlus, BookOpen, Clock } from "lucide-react"

import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Card, CardContent } from "@/components/ui/card"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Separator } from "@/components/ui/separator"

const MOCK_STUDENTS = [
    {
        id: 1,
        name: "Sarah Johnson",
        major: "Computer Science",
        subject: "CSE 100",
        task: "HW 3 - Binary Trees",
        status: "Live",
        avatar: "SJ",
        color: "bg-indigo-500",
    },
    {
        id: 2,
        name: "Alex Chen",
        major: "Data Science",
        subject: "MATH 20C",
        task: "Vector Calculus Practice",
        status: "25m ago",
        avatar: "AC",
        color: "bg-blue-500",
    },
    {
        id: 3,
        name: "Emma Davis",
        major: "Cognitive Science",
        subject: "COGS 9",
        task: "Reading Week 4",
        status: "Live",
        avatar: "ED",
        color: "bg-purple-500",
    },
]

export default function FeedPage() {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-6"
        >
            <div className="flex flex-col gap-1">
                <h1 className="text-3xl font-bold tracking-tight text-white">Study Feed</h1>
                <p className="text-zinc-400">See what your classmates are working on</p>
            </div>

            <div className="flex items-center gap-4">
                <div className="relative flex-1 max-w-md">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500 w-4 h-4" />
                    <Input
                        placeholder="Search subjects (e.g. CSE 100)..."
                        className="pl-9 bg-white/5 border-white/10 text-white placeholder:text-zinc-500 focus-visible:ring-white/20"
                    />
                </div>

                <Tabs defaultValue="all" className="w-[400px]">
                    <TabsList className="grid w-full grid-cols-3 bg-white/5 text-zinc-400">
                        <TabsTrigger value="all" className="data-[state=active]:bg-white/10 data-[state=active]:text-white">All</TabsTrigger>
                        <TabsTrigger value="major" className="data-[state=active]:bg-white/10 data-[state=active]:text-white">My Major</TabsTrigger>
                        <TabsTrigger value="friends" className="data-[state=active]:bg-white/10 data-[state=active]:text-white">Friends</TabsTrigger>
                    </TabsList>
                </Tabs>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {MOCK_STUDENTS.map((student) => (
                    <Card key={student.id} className="pro-card border-white/10 bg-black/40 backdrop-blur-xl shadow-lg">
                        <CardContent className="p-6">
                            <div className="flex justify-between items-start mb-4">
                                <div className="flex gap-3">
                                    <Avatar className={`h-10 w-10 border border-white/10 ${student.id % 2 === 0 ? "bg-indigo-500/20 text-indigo-300" : "bg-blue-500/20 text-blue-300"}`}>
                                        <AvatarFallback>{student.avatar}</AvatarFallback>
                                    </Avatar>
                                    <div>
                                        <h3 className="font-semibold text-white">{student.name}</h3>
                                        <p className="text-xs text-zinc-400">{student.major}</p>
                                    </div>
                                </div>
                                <Button size="sm" variant="ghost" className="h-8 text-indigo-300 bg-indigo-500/10 hover:bg-indigo-500/20 hover:text-white">
                                    <UserPlus className="w-3 h-3 mr-2" />
                                    Connect
                                </Button>
                            </div>

                            <div className="space-y-3 pl-13">
                                <div>
                                    <p className="text-xs text-zinc-500 uppercase tracking-wider font-semibold mb-1">Working on</p>
                                    <div className="flex items-baseline gap-2">
                                        <span className="text-lg font-bold text-white">{student.subject}</span>
                                    </div>
                                    <p className="text-sm text-zinc-300 truncate">{student.task}</p>
                                </div>

                                <Separator className="bg-white/10" />

                                <div className="flex items-center gap-4 text-sm text-zinc-400">
                                    <div className="flex items-center gap-1.5">
                                        <Clock className="w-4 h-4" />
                                        <span>{student.status}</span>
                                    </div>
                                    <div className="flex items-center gap-1.5">
                                        <BookOpen className="w-4 h-4" />
                                        <span>4 sessions</span>
                                    </div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </motion.div>
    )
}
