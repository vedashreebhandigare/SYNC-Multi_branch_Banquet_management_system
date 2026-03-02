import { useState, useEffect } from "react";
import Sidebar from "./Sidebar";
import TopHeader from "./TopHeader";
import LeadPipelinePage from "./LeadPipelinePage";
import LogisticsPage from "../logistics/LogisticsPage";
import MenuPage from "../menu/MenuPage";
import BookingsOverviewPage from "./BookingsOverviewPage";
import ReportsPage from "./ReportsPage";
import CallCoachingPage from "./CallCoachingPage";

export default function DashboardLayout() {
    const [activePage, setActivePage] = useState<string>("dashboard");

    // Check for demo redirect from login
    useEffect(() => {
        const redirect = sessionStorage.getItem("aurora_demo_redirect");
        if (redirect) {
            setActivePage(redirect);
            sessionStorage.removeItem("aurora_demo_redirect");
        }
    }, []);

    // Listen for custom navigation events
    useEffect(() => {
        const handleNav = (e: any) => {
            if (e.detail) setActivePage(e.detail);
        };
        window.addEventListener("aurora_navigate", handleNav as any);
        return () => window.removeEventListener("aurora_navigate", handleNav as any);
    }, []);

    const renderPage = () => {
        switch (activePage) {
            case "logistics":
                return <LogisticsPage />;
            case "menu":
                return <MenuPage />;
            case "calendar":
            case "all-bookings":
                return <BookingsOverviewPage />;
            case "dashboard":
            case "reports":
                return <ReportsPage />;
            case "new-call":
            case "call-history":
            case "call-coach":
                return <CallCoachingPage />;
            case "leads":
            case "lead-pipeline":
            default:
                return <LeadPipelinePage />;
        }
    };

    return (
        <div className="aurora-root">
            <Sidebar activeItemId={activePage} onItemClick={setActivePage} />

            <div className="aurora-main-wrapper">
                <TopHeader />
                <main
                    className="aurora-content"
                    style={{
                        padding: 0,
                        display: "flex",
                        flexDirection: "column",
                        overflow: "hidden",
                    }}
                >
                    {renderPage()}
                </main>
            </div>
        </div>
    );
}
