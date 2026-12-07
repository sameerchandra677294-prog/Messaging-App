import { NextResponse } from "next/server"
import bcrypt from 'bcrypt'
import prisma from "@/app/lib/prisma"

export async function POST (request:Request) {
    const body = await request.json()
    const {email,password,name} = body
    try{
         if(!email || !password || !name){
        return NextResponse.json({
            message : "Missing Informaton",
            
        },{
            status : 400
        })
    }
    
    const hashPassword = await bcrypt.hash(password,12)

    const user  = await prisma.user.create({
        data : {
            name,
            email,
            hashPassword
        }
    })
    return NextResponse.json(user)
    }catch(error){
        console.log(error,"Resgestration Error");
            return NextResponse.json('Internal error', {status: 500})
        
    }
    
   
}