import bcrypt from "bcrypt"
import NextAuth, {AuthOptions} from "next-auth"
import Credentials from "next-auth/providers/credentials"
import Github from "next-auth/providers/github"
import Google from "next-auth/providers/google"

import { PrismaAdapter } from "@next-auth/prisma-adapter"

import prisma from "@/app/lib/prisma"

export const authOptions : AuthOptions = {
    adapter : PrismaAdapter(prisma),
    providers : [
        Github({
            clientId : process.env.GITHUB_ID as string,
            clientSecret : process.env.GITHUB_SECRET as string
        }),
        Google({
            clientId : process.env.GOOGLE_CLIENT_ID as string,
            clientSecret : process.env.GOOGLE_CLIENT_SECRET as string
        }),
        Credentials({
            name : 'credentails',
            credentials : {
                email : {label: "email", type:'text'},
                password : {label:'password', type:'password'}
            },
            async authorize(Credentials){
                if(!Credentials?.email || !Credentials?.password){
                    throw new Error("Invalid Credentials")
                }

                const user = await prisma.user.findUnique({
                    where : {
                        email : Credentials.email
                    }
                })

                if(!user || !user?.hashPassword){
                    throw new Error("Invalid Credentials");
                }

                const isCorrectPassword = await bcrypt.compare(Credentials.password,user.hashPassword);

                if (!isCorrectPassword){
                    throw new Error('Invalid Credentials')
                }

                return user;
            }
        })
    ],
    debug : process.env.NODE_ENV === 'development',
    session :{
        strategy : 'jwt'
    },
    secret : process.env.NEXTAUTH_SECRET
};

const handler = NextAuth(authOptions)
export {handler as GET,handler as POST}