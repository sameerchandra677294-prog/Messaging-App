import getCurrentUser from "@/app/actions/getCurrentUser"

import prisma from "@/app/lib/prisma"
import { pusherServer } from "@/app/lib/pusher"
import { update } from "lodash"

import { NextResponse } from "next/server"


interface Iparams{
    conversationId : string
}

export async function POST(request:Request, {params} : {params : Promise<Iparams>}){

    try{
        const currentUser = await getCurrentUser()
        const {conversationId} = await params

        if(!currentUser || !currentUser?.email){
            return new NextResponse("Unauthorized", { status : 401});
        }

        // Find existing conversation 
        const conversation = await prisma.conversation.findUnique({
            where : {
                id : conversationId
            },
            include : {
                messages : {
                    include :{
                        seen : true
                    }
                },
                users : true,
            }
        });

        if (!conversation){
            return new NextResponse('Invalid Id', {status : 400});
        }

        // Find the last message
        const lastMessage  = conversation.messages[conversation.messages.length - 1];

        if (!lastMessage){
            return NextResponse.json(conversation)
        }

        const updateMessage = await prisma.message.update({
            where: {
                id: lastMessage.id
            },
            include: {
                sender: true,
                seen: true
            },
            data: {
                seen : {
                    connect :{
                        id : currentUser.id
                    }
                }
            }
        })

        await pusherServer.trigger(currentUser.email, 'conversation:update',{
            id: conversationId,
            messages : [updateMessage]
        });

        if(lastMessage.seenIds.indexOf(currentUser.id)!== -1){
            return NextResponse.json(conversation);
        }

        await pusherServer.trigger(conversationId!,'message:update', updateMessage)

        return NextResponse.json(updateMessage)

    }catch(error: any){
        console.log(error, "ERROR_MESSAGE_SEEN")
        return new NextResponse("Internal Error",{status: 500})
    }
    
}