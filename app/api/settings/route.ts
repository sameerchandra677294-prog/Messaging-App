import getCurrentUser from "@/app/actions/getCurrentUser";
import prisma from "@/app/lib/prisma";
import { NextResponse } from "next/server";

export async function POST(request : Request) {
    try{
        const currentUser = await getCurrentUser();
        const body = await request.json()
        const{name,image} = body;

        if(!currentUser?.id){
            return new NextResponse('Unauthorized', {status : 500})
        }

        const updatedUser = await prisma.user.update({
            where :{
                id : currentUser.id
            },
            data :{
                image : image,
                name : name
            }
        })

        return NextResponse.json("Update User")

    }catch(error : any){
        console.log(error, "ERROR_SETTINGS");
        new NextResponse("Internal error", {status : 500})
    }
}