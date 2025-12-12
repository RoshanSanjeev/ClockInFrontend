"use client"

import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Search, Send, Video, Users, User } from "lucide-react"
import { motion } from "framer-motion"

export default function MessagesPage() {
    const conversations = [
        {
            id: 1,
            name: "Sarah Johnson",
            lastMessage: "Hey! How's your CSE 100 studying going?",
            time: "2:30 PM",
            unread: 2,
            avatar: "SJ",
            type: "direct"
        },
        {
            id: 2,
            name: "Study Group - CSE 100",
            lastMessage: "James: I'll be starting a session at 3pm",
            time: "1:15 PM",
            unread: 5,
            avatar: "SG",
            type: "group"
        },
        {
            id: 3,
            name: "Michael Torres",
            lastMessage: "Thanks for the study tips!",
            time: "Yesterday",
            unread: 0,
            avatar: "MT",
            type: "direct"
        }
    ]

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="h-[calc(100vh-6rem)] w-full bg-black/40 border border-white/10 rounded-xl shadow-lg flex flex-col md:flex-row overflow-hidden backdrop-blur-xl"
        >

            {/* Sidebar List */}
            <div className="w-full md:w-1/3 border-r border-white/10 bg-transparent p-4 flex flex-col h-full">
                <h1 className="text-xl font-bold mb-4 text-white">Messages</h1>
                <div className="relative mb-4">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                    <Input
                        placeholder="Search conversations..."
                        className="pl-9 bg-white/5 border-white/10 text-white placeholder:text-zinc-500 focus-visible:ring-indigo-500"
                    />
                </div>

                <div className="flex-1 overflow-y-auto space-y-2">
                    {conversations.map((chat) => (
                        <div key={chat.id} className="p-3 hover:bg-white/5 rounded-lg cursor-pointer flex gap-3 items-start transition-colors border border-transparent hover:border-white/10">
                            <Avatar className={chat.type === "group" ? "bg-zinc-800 text-zinc-300 border border-white/10" : "bg-indigo-500/20 text-indigo-300 border border-indigo-500/30"}>
                                <AvatarFallback>
                                    {chat.type === "group" ? <Users className="w-4 h-4" /> : chat.avatar}
                                </AvatarFallback>
                            </Avatar>
                            <div className="flex-1 min-w-0">
                                <div className="flex justify-between items-baseline mb-1">
                                    <span className="font-semibold text-sm truncate text-white">{chat.name}</span>
                                    <span className="text-[10px] text-zinc-500">{chat.time}</span>
                                </div>
                                <p className="text-xs text-zinc-400 truncate">{chat.lastMessage}</p>
                            </div>
                            {chat.unread > 0 && (
                                <div className="w-5 h-5 rounded-full bg-indigo-500 flex items-center justify-center shadow-lg shadow-indigo-500/20">
                                    <span className="text-[10px] font-bold text-white">{chat.unread}</span>
                                </div>
                            )}
                        </div>
                    ))}
                </div>

                <Button className="w-full mt-4 gap-2 bg-indigo-600 hover:bg-indigo-700 text-white shadow-lg shadow-indigo-500/20 border border-indigo-500/20">
                    <Users className="w-4 h-4" />
                    New Study Group
                </Button>
            </div>

            {/* Chat Area */}
            <div className="hidden md:flex flex-1 flex-col h-full bg-transparent">
                {/* Chat Header */}
                <div className="p-4 border-b border-white/10 flex justify-between items-center bg-transparent">
                    <div className="flex items-center gap-3">
                        <Avatar className="bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                            <AvatarFallback>SJ</AvatarFallback>
                        </Avatar>
                        <div>
                            <h2 className="font-bold text-white">Sarah Johnson</h2>
                            <span className="text-xs text-emerald-400 flex items-center gap-1 font-medium">
                                <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full shadow-[0_0_8px_rgba(52,211,153,0.5)]" />
                                Online
                            </span>
                        </div>
                    </div>
                </div>

                {/* Chat Body */}
                <div className="flex-1 p-4 space-y-4 overflow-y-auto bg-transparent">
                    <div className="bg-white/5 p-3 rounded-lg rounded-tl-none max-w-[80%] border border-white/10 text-zinc-300">
                        <p className="text-sm">Hey! How's your CSE 100 studying going?</p>
                        <span className="text-[10px] text-zinc-500 block mt-1">2:30 PM</span>
                    </div>
                    <div className="bg-indigo-600 p-3 rounded-lg rounded-tr-none max-w-[80%] ml-auto shadow-lg shadow-indigo-500/10 text-white border border-indigo-500/20">
                        <p className="text-sm">Pretty good! Just finished a session on binary trees.</p>
                        <span className="text-[10px] text-indigo-200 block mt-1">2:32 PM</span>
                    </div>

                    {/* Study Invite */}
                    <div className="bg-white/5 p-3 rounded-lg w-full flex justify-between items-center border border-white/10">
                        <span className="text-xs text-zinc-400 font-medium">Sarah is currently in a focus session</span>
                        <Button size="sm" variant="secondary" className="h-7 text-xs bg-white/10 border border-white/10 hover:bg-white/20 text-white shadow-sm">
                            Join Session
                        </Button>
                    </div>
                </div>

                {/* Input Area */}
                <div className="p-4 border-t border-white/10 flex gap-2 bg-transparent">
                    <Input placeholder="Type a message..." className="bg-white/5 border-white/10 text-white placeholder:text-zinc-500 focus-visible:ring-indigo-500" />
                    <Button size="icon" className="bg-indigo-600 hover:bg-indigo-700 text-white shadow-lg shadow-indigo-500/20">
                        <Send className="w-4 h-4" />
                    </Button>
                </div>
            </div>
        </motion.div>
    )
}
