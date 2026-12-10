import { Suspense } from "react";
import { Sidebar } from "../component/Sidebar/Sidebar";
import getUsers from "../actions/getUsers";
import UserList from "./components/UserList";

async function UsersShell({ children }: { children: React.ReactNode }) {
    const users = await getUsers();

    return (
        <Sidebar>
            <div className="h-full">
                <UserList items={users} />
                {children}
            </div>
        </Sidebar>
    );
}

export default function UsersLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <Suspense fallback={null}>
            <UsersShell>{children}</UsersShell>
        </Suspense>
    );
}