import { Metadata } from "next";
import SettingsPanel from "@/components/SettingsPanel";

export const metadata: Metadata = {
    title: "Settings - DevEvent Account Settings",
    description: "Manage your DevEvent account settings, preferences, and security options.",
};

const SettingsPage = () => {
    return (
        <section className="py-8">
            <div className="max-w-4xl mx-auto">
                <div className="mb-8">
                    <h1 className="text-4xl font-bold mb-4">Account Settings</h1>
                    <p className="text-light-200 text-lg">
                        Manage your account preferences and security settings
                    </p>
                </div>
                
                <SettingsPanel />
            </div>
        </section>
    );
};

export default SettingsPage;