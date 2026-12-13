import prisma from "../lib/prisma";
import getCurrentUser from "./getCurrentUser";

export default async function getConversationById (consersationId : string){

    try{
        const currentUser =  await getCurrentUser()

        if(!currentUser?.email){
            return null;

        }

        const conversation = await prisma.conversation.findUnique({
            where : {
                id : consersationId
            },
            include :{
                users : true
            }
            
        })
        return conversation
    }catch(error: any){
        return null;
    }

}