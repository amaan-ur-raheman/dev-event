import { Metadata } from "next";
import ProfileDashboard from "@/components/ProfileDashboard";

export const metadata: Metadata = {
    title: "Profile - Manage Your DevEvent Account",
    description: "View and manage your DevEvent profile, bookings, and account settings.",
};

const ProfilePage = () => {
    return (
        <section className="py-8">
            <div className="max-w-4xl mx-auto">
                <div className="mb-8">
                    <h1 className="text-4xl font-bold mb-4">Your Profile</h1>
                    <p className="text-light-200 text-lg">
                        Manage your account settings and view your event bookings
                    </p>
                </div>
                
                <ProfileDashboard />
            </div>
        </section>
    );
};

export default ProfilePage;