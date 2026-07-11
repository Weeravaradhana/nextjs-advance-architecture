import React from "react";

interface DashboardLayoutProps {
    children: React.ReactNode;   // dashboard/page.tsx එක මෙතනට එනවා
    analytics: React.ReactNode;  // @analytics/page.tsx එක මෙතනට එනවා
    team: React.ReactNode;// @team/page.tsx එක මෙතනට එනවා
    modal:React.ReactNode;
}

export default function DashboardLayout({ children, analytics, team, modal }: DashboardLayoutProps) {

    console.log("Anaylitics", analytics)

    return (
        <div style={{ padding: "30px", fontFamily: "sans-serif" }}>
            <h1>Enterprise Management Dashboard</h1>
            <hr style={{ marginBottom: "20px" }} />

            {/* Dashboard එකේ ප්‍රධාන පිටුව */}
            <div style={{ marginBottom: "20px" }}>{children}</div>

            {/* Slots දෙක Parallel (එක ළඟ) පෙන්වන Grid Layout එක */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
                <div>{analytics}</div>
                <div>{team}</div>
            </div>
            {modal}
        </div>
    );
}