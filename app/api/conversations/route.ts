import getCurrentUser from "@/app/actions/getCurrentUser";
import { NextResponse } from "next/server";
import prisma from "@/app/lib/prisma";
import { pusherServer } from "@/app/lib/pusher";

export async function POST(request: Request) {
    try {
        const currentUser = await getCurrentUser();
        const body = await request.json();
        const {
            userId,
            name,
            isGroup,
            members,
        } = body;

        if (!currentUser?.id || !currentUser?.email) {
            return new NextResponse("Unauthorized", { status: 401 })
        }

        if (isGroup && (!members || members.length < 2 || !name)) {
            return new NextResponse("Invalid data", { status: 400 })
        }

        if (isGroup) {
            const newConverstaion = await prisma.conversation.create({
                data: {
                    name,
                    isGroup,
                    users: {
                        connect: [
                            ...members.map((member: { value: string }) => ({
                                id: member.value
                            })),
                            {
                                id: currentUser.id
                            }

                        ]
                    }
                },
                include: {
                    users: true
                }
            });

            newConverstaion.users.forEach((user)=>{
                if(user.email){
                    pusherServer.trigger(user.email,'conversation:new', newConverstaion)
                }
            })


            return NextResponse.json(newConverstaion);
        }

        const existingConversations = await prisma.conversation.findMany({
            where: {
                OR: [
                    { userIds: { equals: [currentUser.id, userId] } },
                    { userIds: { equals: [userId, currentUser.id] } }
                ]
            }
        });

        if (userId === currentUser.id) {
            return new NextResponse("Invalid user", { status: 400 })
        }

        const singleConversation = existingConversations[0];

        if (singleConversation) {
            return NextResponse.json(singleConversation)
        }

        const newConverstaion = await prisma.conversation.create({
            data: {
                users: {
                    connect: [
                        {
                            id: currentUser.id
                        },
                        {
                            id: userId
                        }
                    ]
                }
            },
            include: {
                users: true
            }
        });

        newConverstaion.users.map((user)=>{
            if(user.email){
                pusherServer.trigger(user.email,"conversation:new",newConverstaion)
            }
        })

        return NextResponse.json(newConverstaion);

    } catch (error: any) {
        console.log("CONVERSATIONS_POST_ERROR", error);
        return NextResponse.json({
            message: "Internal Error"
        }, { status: 500 })
    }
}