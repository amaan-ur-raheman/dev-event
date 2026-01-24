import { Metadata } from "next";
import RegisterForm from "@/components/RegisterForm";

export const metadata: Metadata = {
    title: "Register - Join DevEvent Community",
    description: "Create your DevEvent account to discover and book amazing developer events, conferences, and meetups.",
};

const RegisterPage = () => {
    return (
        <section className="flex-center min-h-[calc(100vh-200px)]">
            <div className="w-full max-w-md">
                <div className="text-center mb-8">
                    <h1 className="text-4xl font-bold mb-4">Join DevEvent</h1>
                    <p className="text-light-200 text-lg">
                        Create your account to discover amazing developer events
                    </p>
                </div>
                
                <RegisterForm />
            </div>
        </section>
    );
};

export default RegisterPage;