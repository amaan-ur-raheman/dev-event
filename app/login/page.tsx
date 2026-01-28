import { Metadata } from "next";
import LoginForm from "@/components/LoginForm";

export const metadata: Metadata = {
    title: "Login - Access Your DevEvent Account",
    description: "Sign in to your DevEvent account to manage your event bookings and discover new developer events.",
};

const LoginPage = () => {
    return (
        <section className="flex-center min-h-[calc(100vh-200px)]">
            <div className="w-full max-w-md">
                <div className="text-center mb-8">
                    <h1 className="text-4xl font-bold mb-4">Welcome Back</h1>
                    <p className="text-light-200 text-lg">
                        Sign in to your DevEvent account
                    </p>
                </div>
                
                <LoginForm />
            </div>
        </section>
    );
};

export default LoginPage;