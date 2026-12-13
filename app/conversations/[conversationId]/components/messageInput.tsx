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

                className="text-black font-light py-2 px-4 bg-neutral-100 w-full rounded-full focus:outline-none"
            />
        </div>
    )
}