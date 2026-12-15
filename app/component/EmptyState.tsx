import { HiChatBubbleOvalLeftEllipsis } from "react-icons/hi2";


export default function EmptyState() {
    return (
        <div className="px-4 py-10 sm:px-6 lg:px-8 h-full flex justify-center items-center bg-slate-50"
        >
            <div className="text-center items-center flex flex-col max-w-sm">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-sky-100 text-sky-600">
                    <HiChatBubbleOvalLeftEllipsis className="h-7 w-7" aria-hidden="true" />
                </div>
                <h3 className="mt-5 text-xl font-semibold tracking-tight text-slate-900">
                    Select a chat or start a new conversation
                </h3>
                <p className="mt-2 text-sm text-slate-500">
                    Choose someone from the list to start chatting.
                </p>
            </div>

        </div>
    )
}