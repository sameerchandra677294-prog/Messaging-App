'use client'
import useConversation from "@/app/hooks/useConversation";
import { FullConversationType } from "@/app/types"
import clsx from "clsx";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react"
import { MdOutlineGroupAdd } from "react-icons/md";
import ConversationBox from "./ConversationBox";
import GroupChatModal from "./GroupChatModal";
import { User } from "@/app/generated/prisma";
import { useSession } from "next-auth/react";
import { pusherClient } from "@/app/lib/pusher";
import { find } from "lodash";



interface ConversationListProps {
    initialItems: FullConversationType[]
    users: User[]
}
export default function ConversationList({ initialItems, users }: ConversationListProps) {

    const session = useSession()

    const [items, setItems] = useState(initialItems);

    // With cacheComponents, this layout stays mounted (hidden) while you're on
    // other pages, so useState keeps its old value. Take fresh server data when it arrives.
    useEffect(() => {
        setItems(initialItems)
    }, [initialItems])
    const [isModalOpen, setIsModalOpen] = useState(false)

    const router = useRouter();
    const { conversationId, isOpen } = useConversation()

    const pusherKey = useMemo(() => {
        return session?.data?.user?.email
    }, [session?.data?.user?.email])




    // Subscribe to the user's channel once per login, so switching conversations
    // doesn't unsubscribe and drop events that arrive in between.
    useEffect(() => {
        if (!pusherKey) {
            return;
        }

        pusherClient.subscribe(pusherKey);

        return () => {
            pusherClient.unsubscribe(pusherKey);
        }
    }, [pusherKey])

    useEffect(() => {
        if (!pusherKey) {
            return;
        }

        const newHandler = (conversation: FullConversationType) => {
            setItems((current) => {
                if (find(current, { id: conversation.id })) {
                    return current;

                }

                return [conversation, ...current]

            });
        };

        const updateHandler = (conversation : FullConversationType)=>{
            setItems((current) => current.map((currentConversation)=>{
                if(currentConversation.id === conversation.id){
                    return{
                        ...currentConversation, messages : conversation.messages
                    }
                }

                return currentConversation
            }))
        }

        const removeHandler = (conversation : FullConversationType)=>{
            setItems((current)=>{
                return [...current.filter((convo)=> convo.id !== conversation.id)]
            })

            if(conversationId === conversation.id){
                router.push('/conversations');
            }

        }

        pusherClient.bind('conversation:new', newHandler)
        pusherClient.bind('conversation:update', updateHandler)
        pusherClient.bind('conversation:remove',removeHandler)
        


        return () => {
            pusherClient.unbind('conversation:new', newHandler);
            pusherClient.unbind('conversation:update', updateHandler)
            pusherClient.unbind('conversation:remove', removeHandler)
        }
    }, [pusherKey,conversationId,router])
    return (
        <>
            <GroupChatModal users={users} isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
            <aside className={clsx(`
             fixed
             inset-y-0
             pb-20
             lg:pb-0
             lg:left-20
             lg:w-80
             lg:block
             overflow-y-auto
             border-r
             border-slate-200
             bg-white
                 `, isOpen ? 'hidden' : 'block w-full left-0')}>
                <div className="px-3">
                    <div className="flex justify-between items-center mb-4 pt-6 px-2">
                        <div className="text-2xl font-bold tracking-tight text-slate-900">
                            Messages
                        </div>
                        <div onClick={() => setIsModalOpen(true)} className="rounded-full p-2 bg-sky-50 text-sky-600 cursor-pointer hover:bg-sky-100 transition">
                            <MdOutlineGroupAdd size={20} />
                        </div>

                    </div>
                    {items.map((item) => (
                        <ConversationBox key={item.id} data={item} selected={conversationId === item.id} />
                    ))}

                </div>
            </aside>
        </>

    )
}