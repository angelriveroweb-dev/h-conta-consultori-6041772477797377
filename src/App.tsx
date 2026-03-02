import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Home } from "./pages/Home";
import { UserProvider, useUser } from "@/context/UserContext";

import { Navbar } from "@/components/sections/Navbar";
import { Footer } from "@/components/sections/Footer";
import { config } from "@/config";
import { StickyCallBar } from "@/components/features/StickyCallBar";
import LexFlowWidget from "@/components/LexFlowWidget";
import { useMemo } from "react";

function ChatbotManager() {
    const { name, email, clientId } = useUser();
    const query = new URLSearchParams(typeof window !== 'undefined' ? window.location.search : "");

    const metadata = useMemo(() => ({
        clientId,
        source: query.get("utm_source") || "direct",
        medium: query.get("utm_medium") || "organic",
        campaign: query.get("utm_campaign") || "none",
        user_name: name || undefined,
        user_email: email || undefined,
        origin: "landing_page"
    }), [clientId, name, email]);

    return (
        <div id="legal-bot-wrapper" className="fixed z-[45]">
            <LexFlowWidget
                botId={config.landingClientId}
                metadata={metadata}
                supabaseUrl={config.supabase.url}
                supabaseKey={config.supabase.anonKey}
            />
        </div>
    );
}

function App() {
    return (
        <UserProvider>
            <Router>
                <div className="relative min-h-screen bg-[#003366] overflow-x-hidden">
                    <div className="noise-bg" />
                    <Navbar />
                    <Routes>
                        <Route path="/" element={<Home />} />
                    </Routes>
                    <Footer />
                    <ChatbotManager />
                    <StickyCallBar />
                </div>
            </Router>
        </UserProvider>
    );
}

export default App;