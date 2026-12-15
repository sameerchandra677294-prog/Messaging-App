'use client'

import Avatar from "@/app/component/Avatar"
import { Conversation, User } from "@/app/generated/prisma"
import useOtherUser from "@/app/hooks/useOtherUser"
import { FullConversationType } from "@/app/types"
import Link from "next/link"
import { useMemo, useState } from "react"
import { HiChevronLeft, HiEllipsisHorizontal } from "react-icons/hi2"
import ProfileDrawer from "./ProfileDrawer"
import AvatarGroup from "@/app/component/AvatarGroup"
import useActivelist from "@/app/hooks/UseActiveList"

interface HeaderProps {
    conversation: Conversation & { users: User[] }
}
export default function Header({ conversation }: HeaderProps) {

    const otherUser = useOtherUser(conversation)
    const [drawerOpen, setDrawerOpen] = useState(false)

    const {members} = useActivelist();
    const isActive = members.indexOf(otherUser?.email!) !== -1

    const statusText = useMemo(() => {
        if (conversation.isGroup) {
            return ` ${conversation.users.length} members`;
        }
        return isActive ?'Active' : 'Offline'
    }, [conversation, isActive])

    return (
        <>
        <ProfileDrawer
            data = {conversation}
            isOpen = {drawerOpen}
            onClose = {()=> setDrawerOpen(false)}
        />

            <div className="bg-white w-full flex border-b border-slate-200 px-4 py-3 lg:px-6 justify-between items-center"
            >
                <div className=" flex gap-3 items-center">
                    <Link className="
                    lg:hidden
                    block
                    text-gray-700
                    hover:text-gray-800
                    transition
                    cursor-pointer
                "

                        href="/conversations">
                        <HiChevronLeft size={32} />
                    </Link>
                    {conversation.isGroup ? (<AvatarGroup users={conversation.users}/>) : (<Avatar user={otherUser} />)}
                    
                    <div className="flex flex-col">
                        <div className="text-sm font-semibold text-slate-900">
                            {conversation.name || otherUser?.name}
                        </div>

                        <div className="text-xs text-slate-500">
                            {statusText}
                        </div>

                    </div>

                </div>
                <HiEllipsisHorizontal size={32}
                    onClick={() => setDrawerOpen(true)}
                    className="text-slate-500 cursor-pointer hover:text-sky-600 transition" />
            </div>
        </>

    )
}