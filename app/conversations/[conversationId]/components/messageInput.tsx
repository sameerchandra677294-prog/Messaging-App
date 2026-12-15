'use client'

import { FieldErrors, FieldValues, UseFormRegister } from "react-hook-form"

interface messageInputProps{
    placeholder? : string,
    id : string,
    type? : string,
    required? : boolean
    register : UseFormRegister<FieldValues>
    errors : FieldErrors

}
export default function MessageInput({placeholder,id,type,register,required,errors}:messageInputProps){
    return(
        <div className="relative w-full">
            <input id={id} type={type} placeholder={placeholder} autoComplete={id}
                {...register(id,{required})}

                className="text-slate-900 placeholder:text-slate-400 py-2.5 px-4 bg-slate-100! w-full rounded-full border-0 focus:ring-2 focus:ring-sky-500 focus:outline-none"
            />
        </div>
    )
}