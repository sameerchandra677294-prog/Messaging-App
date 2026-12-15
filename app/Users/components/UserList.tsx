'use client'

import { User } from "@/app/generated/prisma"
import UserBox from "./UserBox"

interface UserListProps{
    items : User[]
}

export default function UserList({items}: UserListProps){
    return(
        <aside className="fixed inset-y-0 pb-20 lg:pb-0 lg:left-20 lg:w-80 lg:block overflow-y-auto border-r border-slate-200 bg-white block w-full left-0">
            <div className="px-3">
                <div className="flex-col px-2">
                    <div className="text-2xl font-bold tracking-tight text-slate-900 pt-6 pb-4">
                        People
                    </div>
                </div>
                {items.map((item)=>(
                    <UserBox
                    key={item.id}
                    data={item}/>
                ))}
            </div>
        </aside>
    )
}