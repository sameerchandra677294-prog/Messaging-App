'use client'

import useRoutes from "@/app/hooks/useRoutes"
import { useState } from "react"
import DesktopIcon from "./DesktopItems"
import { User } from "@/app/generated/prisma"
import Avatar from "../Avatar"
import SettingsModal from "./SettingsModal"

interface DesktopSidebarProps {
    currentUser: User
}

export default function DesktopSidebar({ currentUser }: DesktopSidebarProps) {
    const routes = useRoutes()
    const [isOpen, setIsOpen] = useState(false)

    console.log(currentUser)
    return (
        <>
        <SettingsModal currentUser = {currentUser} isOpen = {isOpen} onClose = {()=> setIsOpen(false)} />
            <div className="hidden lg:fixed lg:inset-y-0 lg:left-0 lg:z-40 lg:w-20 lg:overflow-y-auto lg:border-r lg:border-slate-200 lg:bg-white lg:pb-4 lg:flex lg:flex-col justify-between">
                <nav className="mt-4 flex flex-col justify-between">
                    <ul role="list" className="flex flex-col items-center space-y-2">
                        {routes.map((item) => (
                            <DesktopIcon
                                key={item.lable}
                                href={item.href}
                                lable={item.lable}
                                icon={item.icon}
                                active={item.active}
                                onClick={item.onClick} />))}
                    </ul>

                </nav>
                <nav className="mt-4 flex flex-col justify-between items-center">
                    <div onClick={() => setIsOpen(true)}
                        className="cursor-pointer rounded-full transition hover:ring-2 hover:ring-sky-200">
                        <Avatar user={currentUser} />
                    </div>
                </nav>
            </div>
        </>

    )
}