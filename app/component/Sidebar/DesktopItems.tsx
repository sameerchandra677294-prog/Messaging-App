'use client'
import clsx from "clsx"
import Link from "next/link"

interface DesktopIconProps{
    lable : string,
    icon : any,
    href : string,
    onClick? : ()=> void,
    active? : boolean
}
export default function DesktopIcon({lable,icon : Icon,href,onClick,active}:DesktopIconProps){
    const handleClick = ()=>{
        if(onClick){
            return onClick();
        }
    }
    return(
        <li onClick={handleClick}>
            <Link href={href}
            className={clsx(`group flex gap-x-3 rounded-xl p-3 text-sm leading-6 font-semibold text-slate-400 transition hover:text-sky-600 hover:bg-sky-50`, active && 'bg-sky-50 text-sky-600')}
            >
                <Icon className = "h-6 w-6 shrink-0"/>
                <span className="sr-only">{lable}</span>
            </Link>

        </li>
    )
}