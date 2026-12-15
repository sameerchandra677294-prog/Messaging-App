'use client'

import Avatar from "@/app/component/Avatar";
import { FullMessageType } from "@/app/types"
import clsx from "clsx";
import { format } from "date-fns";
import { useSession } from "next-auth/react";
import Image from "next/image";
import { useState } from "react";
import ImageModal from "./ImageModal";

interface MessageBoxProps {
    data: FullMessageType;
    isLast?: boolean;
}

export default function MessageBox({ data, isLast }: MessageBoxProps) {

    const session = useSession()

    const [imageModalOpen, setImageModalOpen] = useState(false)

    const isOwn = session?.data?.user?.email === data?.sender?.email

    const seenList = (data.seen || []).filter((user) => user.email !== data?.sender?.email)
        .map((user) => user.name).join(', ')

    const container = clsx(
        "flex gap-3 px-4 py-2",
        isOwn && "justify-end"
    )

    const avatar = clsx(isOwn && "order-2")

    const body = clsx(
        "flex flex-col gap-2",
        (isOwn && 'items-end')
    )

    const message = clsx(
        "text-sm w-fit overflow-hidden",
        isOwn ? 'bg-sky-500 text-white' : 'bg-white text-slate-900 ring-1 ring-slate-200',
        data.image ? 'rounded-xl p-0' : clsx('rounded-2xl py-2 px-3.5', isOwn ? 'rounded-br-md' : 'rounded-bl-md')
    )

    return (
        <div className={container}>
            <div className={avatar}>
                <Avatar user={data.sender} />
            </div>
            <div className={body}>
                <div className="flex items-center gap-1">
                    <div className="text-xs font-medium text-slate-500">
                        {data.sender.name}
                    </div>
                    <div className="text-xs text-gray-400">
                        {format(new Date(data.createdAt), 'p')}
                    </div>
                </div>
                <div className={message}>
                    <ImageModal 
                        src = {data.image}
                        isOpen = {imageModalOpen}
                        onClose = {()=> setImageModalOpen(false)}
                    />
                    {data.image ? (
                        <Image
                            onClick={()=>setImageModalOpen(true)}
                            alt="Image"
                            height="288"
                            width='288'
                            src={data.image}
                            className="object-cover
                            cursor-pointer
                            hover:scale-110
                            transition"
                        />
                    ) : (<div>
                        {data.body}
                    </div>)}
                </div>
                {isLast && isOwn && seenList.length > 0 &&(
                    <div className="text-xs text-slate-400">
                        {`Seen by ${seenList}`}
                    </div>
                ) }
            </div>
        </div>
    )
}