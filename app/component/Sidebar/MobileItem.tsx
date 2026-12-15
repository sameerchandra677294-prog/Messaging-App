'use client'
import clsx from "clsx"
import Link from "next/link"

interface MobileItemProps{
    href: string;
    active? : boolean
    onClick? : ()=> void
    icon : any
}
export default function MobileItem({href,onClick,active,icon:Icon}:MobileItemProps){

    const handleClick = ()=>{
        if(onClick){
            return onClick();
        }
    }
    return(
        <Link onClick={onClick} href={href}
        className={clsx(`group flex gap-x-3 text-sm leading-6 font-semibold w-full justify-center p-4 text-slate-400 transition hover:text-sky-600 hover:bg-sky-50`,
        active && 'bg-sky-50 text-sky-600')}
        >
            <Icon className = "h-6 w-6">

            </Icon>
        </Link>
    )
}