import { Suspense } from "react";
import getConversations from "../actions/getConversations";
import { Sidebar } from "../component/Sidebar/Sidebar";
import ConversationList from "./components/ConversationList";
import getUsers from "../actions/getUsers";

async function ConversationsShell({ children }: { children: React.ReactNode }) {
    const conversations = await getConversations()
    const users = await getUsers()
    return (
        <Sidebar>
            <div className=" h-full">
                <ConversationList
                    users = {users}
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