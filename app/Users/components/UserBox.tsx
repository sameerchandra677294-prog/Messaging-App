'use client'
import Avatar from "@/app/component/Avatar";
import LoadingModal from "@/app/component/LoadingModal";
import { User } from "@/app/generated/prisma";
import axios from "axios";
import { useRouter } from "next/navigation";

import { useCallback, useState } from "react"

interface UserBoxProps {
    data: User
}

export default function UserBox({ data }: UserBoxProps) {
    const router = useRouter()
    const [isLoading, setIsloading] = useState(false);

    const handleClick = useCallback(() => {
        setIsloading(true)

        axios.post("/api/conversations", {
            userId: data.id
        }).then((data) => {
            router.refresh()
            router.push(`/conversations/${data.data.id}`)
        }).finally(() => setIsloading(false))
    }, [data, router])
    return (
        <>
        {isLoading && (<LoadingModal />)}
            
            <div onClick={handleClick} className="w-full relative flex items-center space-x-3 bg-white p-3 hover:bg-slate-50 rounded-xl transition cursor-pointer">
                <Avatar user={data} />
                <div className=" min-w-0 flex-1">
                    <div className=" focus:outline-none">
                        <div className="flex justify-between items-center">
                            <p className="text-sm font-semibold text-slate-900 truncate">
                                {data.name}
                            </p>
                        </div>
                        <p className="truncate text-xs text-slate-500">
                            {data.email}
                        </p>

                    </div>

                </div>
            </div>
        </>

    )
}