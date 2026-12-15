
import { IconType } from "react-icons"

interface AuthSocialButtonProps{
    icon : IconType
    onClick : ()=> void
    label? : string
}
export default function AuthSocialButton({icon:Icon,onClick,label}:AuthSocialButtonProps){
    return(
        <button type="button"
        onClick={onClick}
        className="inline-flex
        w-full
        items-center
        justify-center
        gap-2
        rounded-lg
        bg-white
        px-4
        py-2.5
        text-sm
        font-medium
        text-gray-700
        shadow-sm
        ring-1
        ring-inset
        ring-gray-300
        transition
        hover:bg-gray-50
        focus-visible:outline
        focus-visible:outline-2
        focus-visible:outline-offset-2
        focus-visible:outline-sky-500">
            <Icon className="h-5 w-5" aria-hidden="true"/>
            {label && <span>{label}</span>}
        </button>
    )
}
