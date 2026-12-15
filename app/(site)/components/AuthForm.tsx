"use client";

import Button from "@/app/component/button";
import Input from "@/app/component/Input/input";
import { useCallback, useEffect, useState } from "react";
import { FieldValues, SubmitHandler, useForm } from "react-hook-form";
import AuthSocialButton from "./AuthSocialButton";
import { BsGithub, BsGoogle } from "react-icons/bs";
import axios from "axios";
import toast from "react-hot-toast";
import { signIn, useSession } from "next-auth/react";
import { useRouter } from "next/navigation";


type Varient = "LOGIN" | "REGISTER";

export default function AuthForm() {
    const session = useSession();
    const router = useRouter()
    const [varient, setVarient] = useState<Varient>("LOGIN")
    const [isLoading, setIsLoading] = useState(false)

    useEffect(()=>{
        if(session?.status === 'authenticated'){
            router.push('/Users')
            
        }
    },[session?.status,router])

    const toggleVariant = useCallback(() => {
        if (varient === "LOGIN") {
            setVarient("REGISTER")
        } else {
            setVarient("LOGIN")
        }
    }, [varient])

    const { register, handleSubmit, formState: {
        errors
    } } = useForm<FieldValues>({
        defaultValues: {
            name: "",
            email: "",
            password: ""
        }

    })

    const onSubmit: SubmitHandler<FieldValues> = (data) => {
        setIsLoading(true)

        if (varient === "REGISTER") {
            axios.post("/api/regester",data)
            .then(()=> signIn('credentials',data))
            .catch(()=> toast.error("Something went wrong"))
            .finally(()=> setIsLoading(false))
        }

        if (varient === "LOGIN") {
            signIn('credentials',{
                ...data,
                redirect: false
            })
            .then((callback)=>{
                if(callback?.error){
                    toast.error("Invalid Credentials")
                }
                if(callback?.ok && !callback?.error){
                    toast.success("Sucess")
                    router.push('/Users');
                }
            }).finally(()=> setIsLoading(false))
        }
    }

    const socialAction = (action: string) => {
        setIsLoading(true)

        signIn(action,{redirect : false}).then((callback)=>{
            if(callback?.error){
                toast.error('Invalid Credentials')
            }
            if(callback?.ok && !callback?.error){
                toast.success('Logged In')
            }
        }).finally(()=> setIsLoading(false))
    }
    return (
        <div className="mt-8">
            <h2 className="text-2xl font-bold tracking-tight text-gray-900">
                {varient === 'LOGIN' ? "Sign in to your account" : "Create your account"}
            </h2>
            <p className="mt-2 text-sm text-gray-500">
                {varient === 'LOGIN' ? "Welcome back. Enter your details to continue." : "It only takes a minute to get started."}
            </p>

            <form className="mt-8 space-y-5" onSubmit={handleSubmit(onSubmit)}>
                {varient === "REGISTER" && (
                    <Input id="name" lable="Name" register={register} errors={errors}></Input>
                )}
                <Input id="email" lable="Email" type="email" register={register} errors={errors}></Input>
                <Input id="password" lable="Password" type="password" register={register} errors={errors}></Input>
                <div className="pt-2">
                    <Button
                        type="submit"
                        disabled={isLoading}
                        fullWidth

                    >
                        {varient === 'LOGIN' ? "Sign in" : "Create account"}
                    </Button>
                </div>
            </form>

            <div className="mt-8">
                <div className="relative">
                    <div className="absolute inset-0 flex items-center" aria-hidden="true">
                        <div className="w-full border-t border-gray-200" />
                    </div>
                    <div className="relative flex justify-center text-sm">
                        <span className="bg-white px-3 text-gray-500">
                            Or continue with
                        </span>
                    </div>
                </div>
                <div className="mt-6 grid grid-cols-2 gap-3">
                    <AuthSocialButton icon={BsGithub} label="GitHub" onClick={() => socialAction('github')} />
                    <AuthSocialButton icon={BsGoogle} label="Google" onClick={() => socialAction('google')} />
                </div>
            </div>

            <p className="mt-8 text-center text-sm text-gray-500">
                {varient ==='LOGIN' ? 'New to Messenger?': 'Already have an account?'}{' '}
                <button type="button" onClick={toggleVariant}
                className="font-semibold text-sky-600 hover:text-sky-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500 rounded">
                    {varient ==='LOGIN' ? 'Create an account' : 'Sign in'}
                </button>
            </p>
        </div>
    )
}