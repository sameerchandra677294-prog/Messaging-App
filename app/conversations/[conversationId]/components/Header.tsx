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

interface HeaderProps {
    conversation: Conversation & { users: User[] }
}
export default function Header({ conversation }: HeaderProps) {

    const otherUser = useOtherUser(conversation)
    const [drawerOpen, setDrawerOpen] = useState(false)

    const statusText = useMemo(() => {
        if (conversation.isGroup) {
            return ` ${conversation.users.length} members`;
        }
        return "Active"
    }, [conversation])

    return (
        <>
        <ProfileDrawer
            data = {conversation}
            isOpen = {drawerOpen}
            onClose = {()=> setDrawerOpen(false)}
        />

            <div className="
            bg-white
            w-full
            flex
            border-b-[1px]
            border-b-gray-200
            sm:px-4
            py-3
            py-4
            lg:px-6
            justify-between
            items-center
            shadow-sm
            "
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
                        <div>
                            {conversation.name || otherUser?.name}
                        </div>

                        <div className="text-sm font-light text-neutral-500">
                            {statusText}
                        </div>

                    </div>

                </div>
                <HiEllipsisHorizontal size={32}
                    onClick={() => setDrawerOpen(true)}
                    className="text-gray-700 cursor-pointer hover:text-gray-800 transition" />
            </div>
        </>

    )
}