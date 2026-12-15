import getCurrentUser from "@/app/actions/getCurrentUser"
import prisma from "@/app/lib/prisma";

import { NextResponse } from "next/server"

import { pusherClient, pusherServer } from "@/app/lib/pusher";


export async function POST(request : Request) {
    try{
        const currentUser = await getCurrentUser();
        const body = await request.json();
        const {message,conversationId, image} = body;
        
        if(!currentUser || !currentUser?.email){
            return new NextResponse("Unautharized", {status: 401})
        }

        const newMessage = await prisma.message.create({
            data : {
                body : message,
                image : image,
                conservastion : {
                    connect: { id: conversationId }
                },
                sender :{
                    connect : {
                        id : currentUser.id
                    }
                },
                seen :{
                    connect :
                    {
                        id : currentUser.id
                    }
                }
            },
            include : {
                seen : true,
                sender : true
            }
        })

        const updateConversation = await prisma.conversation.update({
            where :{
                id : conversationId
            },
            data :{
                lastMessageAt : new Date(),
                messages : {
                    connect :{
                        id : newMessage.id
                    }
                }
            },
            include : {
                users : true,
                messages : {
                    include : {
                        seen : true
                    }
                }
            }
        });

        await pusherServer.trigger(conversationId,"message:new", newMessage)

        const lastmessage = updateConversation.messages[updateConversation.messages.length - 1];

        updateConversation.users.map((user)=>{
            pusherServer.trigger(user.email!, 'conversation:update',{
                id : conversationId,
                messages : [lastmessage]
            })
        })

        
        
        return  NextResponse.json(newMessage)
    }catch(error : any){
        console.log(error, "Error MEssage")
        return new NextResponse('Internal Error', {status : 500})
    }
    
}