'use client'

import Avatar from "@/app/component/Avatar";
import useOtherUser from "@/app/hooks/useOtherUser"
import { FullConversationType } from "@/app/types"
import clsx from "clsx";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useCallback, useMemo } from "react";
import { format } from "date-fns";
import AvatarGroup from "@/app/component/AvatarGroup";



interface ConversationBoxProps{
    data : FullConversationType,
    selected : boolean
}


export default function ConversationBox({data,selected}:ConversationBoxProps){
    const otherUser = useOtherUser(data);
    const session  = useSession();
    const router = useRouter()

    const handleClick = useCallback(()=>{
        router.push(`/conversations/${data.id}`)
    },[data.id, router])

    const lastMessage = useMemo(()=>{
        const messages = data.messages || [];

        return messages[messages.length-1];

    },[data.messages])

    const userEmail = useMemo(()=>{
        return session?.data?.user?.email
    },[session?.data?.user?.email])

    const hasSeen = useMemo(()=>{
        if(!lastMessage){
            return false;
        }

        const seenArray = lastMessage.seen || []

        if(!userEmail){
            return false;
        }

        return seenArray.filter((user)=> user.email === userEmail).length !== 0;
    },[ lastMessage, userEmail])

    const lastMessageText = useMemo(()=>{
        if(lastMessage?.image){
            return "Sent an image"
        }

        if (lastMessage?.body){
            return lastMessage.body
        }

        return "Started a conversation "
    },[lastMessage])

    if (!otherUser) console.log('BAD CONVERSATION', data.id, data.isGroup, data.users.map(u => u.email))

    return(
        <div  onClick={handleClick} className={clsx(`
            w-full relative flex items-center
            space-x-3 hover:bg-slate-50 rounded-xl
            transition cursor-pointer p-3
             `,selected ? 'bg-sky-50 hover:bg-sky-50' : 'bg-white')}>
            
            {data.isGroup ? (<AvatarGroup users = {data.users}/>) :(<Avatar user={otherUser}/>) }
            
            <div className=" min-w-0 flex-1">
                <div className="focus:outline-none">
                    <div className=" flex justify-between items-center mb-1">
                        <p className="text-sm font-semibold text-slate-900 truncate">
                            {data.name || otherUser?.name || 'Unknown user'}
                        </p>
                        {lastMessage?.createdAt && (
                            <p className="ml-2 shrink-0 text-xs text-slate-400">
                                {format(new Date(lastMessage.createdAt),'p')}
                            </p>
                        )}
                    </div>
                    <p className={clsx(`
                            truncate
                            text-sm
                        `,hasSeen ? 'text-slate-500' : 'text-slate-900 font-medium')}>
                        {lastMessageText}
                    </p>
                </div>

            </div>
        </div>
    )
}