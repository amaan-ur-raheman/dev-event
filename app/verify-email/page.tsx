import { Metadata } from "next";
import EmailVerification from "@/components/EmailVerification";

export const metadata: Metadata = {
    title: "Verify Email - DevEvent",
    description: "Verify your email address to complete your DevEvent account setup.",
};

const VerifyEmailPage = () => {
    return (
        <section className="flex-center min-h-[calc(100vh-200px)]">
            <div className="w-full max-w-md">
                <EmailVerification />
            </div>
        </section>
    );
};

export default VerifyEmailPage;