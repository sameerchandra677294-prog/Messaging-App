
import { useSession } from "next-auth/react";
import { User } from "../generated/prisma";
import { FullConversationType } from "../types";
import { useMemo } from "react";


export default function useOtherUser(conversation : FullConversationType | {users : User[]}){
    const session = useSession()

    const otherUser = useMemo(()=>{
        const currentuserEmail = session?.data?.user?.email;

        const  otherUser = conversation.users.filter((user)=> user.email !== currentuserEmail)

        return otherUser[0]
    },[session?.data?.user?.email, conversation.users]);

    return otherUser;
}