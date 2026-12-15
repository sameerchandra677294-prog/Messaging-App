'use client'

import useConversation from "@/app/hooks/useConversation"
import axios from "axios";
import { FieldValues, SubmitHandler, useForm } from "react-hook-form"
import { HiPaperAirplane, HiPhoto } from "react-icons/hi2";
import MessageInput from "./messageInput";
import { CldUploadButton } from "next-cloudinary";

export default function Form() {

    const { conversationId } = useConversation()

    const { register, handleSubmit, setValue, formState: { errors } } = useForm<FieldValues>({
        defaultValues: {
            message: ''
        }
    });

    const onSubmit: SubmitHandler<FieldValues> = (data) => {
        setValue('message', '', { shouldValidate: true })
        axios.post('/api/messages', {
            ...data,
            conversationId: conversationId
        })
    }

    const handleUpload = (result : any)=>{  
        axios.post('/api/messages',{
            image : result?.info?.secure_url,
            conversationId
        })

    }

    return (
        <div className="py-3 px-4 bg-white border-t border-slate-200 flex items-center gap-2 lg:gap-4 w-full">
            <CldUploadButton options={{maxFiles : 1}} onSuccess={handleUpload} uploadPreset="doklergr">
                <HiPhoto size={30} className="text-sky-500" />
            </CldUploadButton>

            <form className="flex items-center gap-2 lg:gap-4 w-full " onSubmit={handleSubmit(onSubmit)}>
                <MessageInput id="message" register={register} errors={errors} required placeholder="Write a message" />
                <button type="submit" className="rounded-full p-2.5 bg-sky-500 cursor-pointer hover:bg-sky-600 transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500">
                    <HiPaperAirplane size={18} className="text-white" />
                </button>
            </form>
        </div>
    )
}