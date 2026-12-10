'use client'
import { useMemo } from "react";
import { usePathname } from "next/navigation";
import { HiChat } from "react-icons/hi";
import { HiArrowLeftOnRectangle,  HiUsers } from "react-icons/hi2";
import { signOut } from "next-auth/react";
import useConversation from "./useConversation";


export default function useRoutes(){
    const pathname = usePathname();
    const {conversationId} = useConversation()

    const routes = useMemo(()=>[
        {
            lable : "Chat",
            href : '/conversations',
            icon : HiChat,
            active : pathname === '/conversations' || !!conversationId
        },
        {
            lable : 'Users',
            href : '/Users',
            icon: HiUsers,
            active : pathname === '/Users'
        },
        {
            lable : 'Logout',
            href : '#',
            onClick : ()=> signOut(),
            icon : HiArrowLeftOnRectangle
        }
    ],[pathname,conversationId])

    return routes
}


