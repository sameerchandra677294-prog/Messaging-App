import getCurrentUser from "@/app/actions/getCurrentUser";
import prisma from "@/app/lib/prisma";
import { pusherServer } from "@/app/lib/pusher";
import { NextResponse } from "next/server";

interface IParams{
    conversationId : string
}

export async function DELETE(request:Request,{params} : {params : Promise<IParams>}) {
    try{
        const {conversationId} = await params
        const currentUser = await getCurrentUser()

        if(!currentUser?.id){
            return new NextResponse("Unauthorized", {status: 500})
        }

        const existingConversation = await prisma.conversation.findUnique({
            where :{
                id : conversationId
            },
            include : {
                users : true
            }
        })

        if(!existingConversation){
            return new NextResponse("Invalid Id", {status : 500})
        }

        const deletedConversation  = await prisma.conversation.deleteMany({
            where : {
                id: conversationId,
                userIds : {
                    hasSome : [currentUser.id]
                }
            }
        })

        existingConversation.users.forEach((user)=>{
            if(user.email){
                pusherServer.trigger(user.email, 'conversation:remove', existingConversation)
            }
        })


        return NextResponse.json(deletedConversation)

    }catch(error :any){
        console.log(error,"ERROR_CONVERSATION_DELETE");
        return new NextResponse("Internal Error",{status: 500})
    }
}