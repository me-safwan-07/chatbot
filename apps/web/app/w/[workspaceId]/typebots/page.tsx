"use client";



import { useRouter } from "next/navigation";
import { DashboardPage } from "../../../../features/dashboard/components/DashboardPage";

export default function Page() {
    const router = useRouter();
    

    // if (!workspaceId) return null;

    return <DashboardPage />
}