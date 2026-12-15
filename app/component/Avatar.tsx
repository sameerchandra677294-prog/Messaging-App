'use client'

import Image from "next/image"
import { User } from "../generated/prisma"
import useActivelist from "../hooks/UseActiveList"

interface AvatarProps{
    user? : User
}
export default function Avatar({user}:AvatarProps){

    const {members} = useActivelist()
    const isActive = members.indexOf(user?.email!)!== -1;
    return(
        <div className="relative">
            <div className="
            relative
            inline-block
            rounded-full
            overflow-hidden
            h-9
            w-9
            md:h-11
            md:w-11
            ">
               <Image alt="Avatar"
               src={user?.image || "/Portrait_Placeholder.png"}
               fill
               /> 

            </div>
            {isActive && (<span className=" absolute block rounded-full bg-green-500 ring-2 ring-white
            top-0 right-0 h-2 md:h-3 md:w-3"></span>)}
            
        </div>
    )
}