import { Suspense } from "react";
import getConversations from "../actions/getConversations";
import { Sidebar } from "../component/Sidebar/Sidebar";
import ConversationList from "./components/ConversationList";

async function ConversationsShell({ children }: { children: React.ReactNode }) {
    const conversations = await getConversations()
    return (
        <Sidebar>
            <div className=" h-full">
                <ConversationList
                    initialItems={conversations}
                />
                {children}
            </div>
        </Sidebar>
    )
}

export default function ConversationsLayout({ children }: { children: React.ReactNode }) {
    return (
        <Suspense fallback={null}>
            <ConversationsShell>{children}</ConversationsShell>
        </Suspense>
    )
}