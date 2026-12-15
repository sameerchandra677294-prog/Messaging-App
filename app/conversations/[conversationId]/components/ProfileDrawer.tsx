import { Conversation, User } from "@/app/generated/prisma"
import useOtherUser from "@/app/hooks/useOtherUser"
import { format } from "date-fns"
import { useMemo, useState } from "react"

import { Dialog, DialogPanel, Transition, TransitionChild } from "@headlessui/react";
import { Fragment } from "react";

import { IoClose, IoTrash } from "react-icons/io5"
import Avatar from "@/app/component/Avatar";

import ConfirmModal from "./ConfirmModal";
import AvatarGroup from "@/app/component/AvatarGroup";
import useActivelist from "@/app/hooks/UseActiveList";

interface ProfileDrawerProps {
    isOpen: boolean
    onClose: () => void
    data: Conversation & {
        users: User[]
    }
}

export default function ProfileDrawer({ isOpen, onClose, data }: ProfileDrawerProps) {

    const otherUser = useOtherUser(data)
    const[confirmOpen, setconfirmOpen] = useState(false)

    const{ members} = useActivelist()
    const isActive = members.indexOf(otherUser?.email!) !== -1 

    const joinedDate = useMemo(() => {
        if (!otherUser?.createdAt) return ""
        return format(new Date(otherUser.createdAt), "PP")
    }, [otherUser?.createdAt])

    const title = useMemo(() => {
        return data.name || otherUser?.name
    }, [data.name, otherUser?.name])

    const statusText = useMemo(() => {
        if (data.isGroup) {
            return `${data.users.length} members`
        }
        return isActive ? 'Active' : "Offline"
    }, [data,isActive])

    return (
        <>
        <ConfirmModal isOpen={confirmOpen} onClose={()=>setconfirmOpen(false)}>
            
        </ConfirmModal>
            <Transition show={isOpen} as={Fragment}>
                <Dialog as="div" className="relative z-50" onClose={onClose}>
                    <TransitionChild
                        as={Fragment}
                        enter="ease-out duration-500"
                        enterFrom="opacity-0"
                        enterTo="opacity-100"
                        leave="ease-in duration-500"
                        leaveFrom="opacity-100"
                        leaveTo="opacity-0"
                    >
                        <div className="fixed inset-0 bg-gray-500/50" />
                    </TransitionChild>

                    <div className="fixed inset-0 overflow-hidden">
                        <div className="absolute inset-0 overflow-hidden">
                            <div className="pointer-events-none fixed inset-y-0 right-0 flex max-w-full pl-10">
                                <TransitionChild
                                    as={Fragment}
                                    enter="transform transition ease-in-out duration-500"
                                    enterFrom="translate-x-full"
                                    enterTo="translate-x-0"
                                    leave="transform transition ease-in-out duration-500"
                                    leaveFrom="translate-x-0"
                                    leaveTo="translate-x-full"
                                >
                                    <DialogPanel className="pointer-events-auto w-screen max-w-md">
                                        <div className="flex h-full flex-col overflow-y-auto bg-white shadow-2xl">

                                            {/* Top bar */}
                                            <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4 sm:px-6">
                                                <h2 className="text-base font-semibold text-gray-900">
                                                    Profile
                                                </h2>
                                                <button
                                                    onClick={onClose}
                                                    type="button"
                                                    className="
                                                        rounded-full
                                                        p-1.5
                                                        text-gray-400
                                                        transition
                                                        hover:bg-gray-100
                                                        hover:text-gray-600
                                                        focus:outline-none
                                                        focus:ring-2
                                                        focus:ring-sky-500
                                                        focus:ring-offset-2
                                                    "
                                                >
                                                    <span className="sr-only">Close Panel</span>
                                                    <IoClose size={22} />
                                                </button>
                                            </div>

                                            {/* Profile header */}
                                            <div className="flex flex-col items-center bg-gradient-to-b from-sky-50 to-white px-6 pb-6 pt-8">
                                                <div className="mb-4 rounded-full bg-white p-1.5 shadow-md ring-4 ring-sky-100">
                                                    {data.isGroup ?  (<AvatarGroup users={data.users} />) : (<Avatar user={otherUser} />) }
                                                    
                                                </div>
                                                <div className="text-xl font-semibold text-gray-900">
                                                    {title}
                                                </div>
                                                <div className="mt-2 rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-600">
                                                    {statusText}
                                                </div>

                                                {/* Actions */}
                                                <div className="mt-7 flex gap-10">
                                                    <div
                                                        onClick={() => setconfirmOpen(true)}
                                                        className="group flex cursor-pointer flex-col items-center gap-2"
                                                    >
                                                        <div  className="
                                                            flex
                                                            h-12
                                                            w-12
                                                            items-center
                                                            justify-center
                                                            rounded-full
                                                            bg-white
                                                            text-gray-600
                                                            shadow-sm
                                                            ring-1
                                                            ring-gray-200
                                                            transition
                                                            group-hover:bg-rose-50
                                                            group-hover:text-rose-600
                                                            group-hover:ring-rose-200
                                                        ">
                                                            <IoTrash size={20} />
                                                        </div>
                                                        <div className="text-sm font-medium text-gray-600 transition group-hover:text-rose-600">
                                                            Delete
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Details */}
                                            <div className="flex-1 px-5 pb-8 sm:px-6">
                                                <dl className="divide-y divide-gray-100 rounded-xl border border-gray-100 bg-white px-4 shadow-sm">
                                                    {data.isGroup && (
                                                        <div>
                                                            <dt className="
                                                                text-sm font-medium text-gray-500
                                                                sm:w-40 sm:flex-shrink-0
                                                            ">
                                                                Emails
                                                            </dt>
                                                            <dd className=" mt-1 text-sm text-gray-900 sm:col-span-2 ">
                                                                {data.users.map((user) => user.email).join(', ')}
                                                            </dd>
                                                        </div>
                                                    )}
                                                    {!data.isGroup && (
                                                        <div className="py-4">
                                                            <dt className="text-xs font-medium uppercase tracking-wide text-gray-400">
                                                                Email
                                                            </dt>
                                                            <dd className="mt-1 break-all text-sm text-gray-900">
                                                                {otherUser?.email}
                                                            </dd>
                                                        </div>
                                                    )}
                                                    {!data.isGroup && (
                                                        <div className="py-4">
                                                            <dt className="text-xs font-medium uppercase tracking-wide text-gray-400">
                                                                Joined
                                                            </dt>
                                                            <dd className="mt-1 text-sm text-gray-900">
                                                                <time dateTime={joinedDate}>
                                                                    {joinedDate}
                                                                </time>
                                                            </dd>
                                                        </div>
                                                    )}
                                                </dl>
                                            </div>
                                        </div>
                                    </DialogPanel>
                                </TransitionChild>
                            </div>
                        </div>
                    </div>
                </Dialog>
            </Transition>
        </>
    )
}