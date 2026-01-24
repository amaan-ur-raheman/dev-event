"use client";

import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { Mail, CheckCircle, XCircle, RefreshCw } from "lucide-react";
import LoadingSpinner from "./LoadingSpinner";

const EmailVerification = () => {
    const searchParams = useSearchParams();
    const [status, setStatus] = useState<"loading" | "success" | "error" | "resend">("loading");
    const [message, setMessage] = useState("");
    const [isResending, setIsResending] = useState(false);

    useEffect(() => {
        const token = searchParams.get("token");
        
        if (token) {
            verifyEmail(token);
        } else {
            setStatus("resend");
            setMessage("No verification token provided. You can request a new verification email below.");
        }
    }, [searchParams]);

    const verifyEmail = async (token: string) => {
        try {
            const response = await fetch("/api/user/verify-email", {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ token }),
            });

            const data = await response.json();

            if (response.ok) {
                setStatus("success");
                setMessage("Your email has been verified successfully! You can now access all features.");
            } else {
                setStatus("error");
                setMessage(data.message || "Email verification failed. The link may be invalid or expired.");
            }
        } catch (error) {
            setStatus("error");
            setMessage("An error occurred during verification. Please try again.");
        }
    };

    const handleResendVerification = async () => {
        setIsResending(true);
        
        try {
            // In a real app, you'd get the user ID from authentication context
            const mockUserId = "user123"; // This would come from your auth system
            
            const response = await fetch("/api/user/verify-email", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ userId: mockUserId }),
            });

            const data = await response.json();

            if (response.ok) {
                setMessage("Verification email sent! Please check your inbox and click the verification link.");
                // In development, you might want to show the verification URL
                if (data.verificationUrl) {
                    console.log("Verification URL:", data.verificationUrl);
                }
            } else {
                setMessage(data.message || "Failed to send verification email. Please try again.");
            }
        } catch (error) {
            setMessage("An error occurred while sending the verification email. Please try again.");
        } finally {
            setIsResending(false);
        }
    };

    const renderContent = () => {
        switch (status) {
            case "loading":
                return (
                    <div className="text-center">
                        <LoadingSpinner />
                        <h1 className="text-2xl font-bold mt-4 mb-2">Verifying Your Email</h1>
                        <p className="text-light-200">Please wait while we verify your email address...</p>
                    </div>
                );

            case "success":
                return (
                    <div className="text-center">
                        <CheckCircle className="w-16 h-16 text-green-400 mx-auto mb-4" />
                        <h1 className="text-2xl font-bold mb-4 text-green-400">Email Verified!</h1>
                        <p className="text-light-200 mb-6">{message}</p>
                        <div className="space-y-3">
                            <a
                                href="/profile"
                                className="block w-full bg-primary hover:bg-primary/90 text-black font-semibold py-3 px-4 rounded-md transition-colors text-center"
                            >
                                Go to Profile
                            </a>
                            <a
                                href="/"
                                className="block w-full bg-dark-200 hover:bg-dark-200/80 text-white font-medium py-3 px-4 rounded-md transition-colors text-center"
                            >
                                Explore Events
                            </a>
                        </div>
                    </div>
                );

            case "error":
                return (
                    <div className="text-center">
                        <XCircle className="w-16 h-16 text-red-400 mx-auto mb-4" />
                        <h1 className="text-2xl font-bold mb-4 text-red-400">Verification Failed</h1>
                        <p className="text-light-200 mb-6">{message}</p>
                        <div className="space-y-3">
                            <button
                                onClick={handleResendVerification}
                                disabled={isResending}
                                className="w-full bg-primary hover:bg-primary/90 disabled:bg-primary/50 disabled:cursor-not-allowed text-black font-semibold py-3 px-4 rounded-md transition-colors flex items-center justify-center gap-2"
                            >
                                {isResending ? (
                                    <>
                                        <RefreshCw className="w-4 h-4 animate-spin" />
                                        Sending...
                                    </>
                                ) : (
                                    <>
                                        <Mail className="w-4 h-4" />
                                        Resend Verification Email
                                    </>
                                )}
                            </button>
                            <a
                                href="/login"
                                className="block w-full bg-dark-200 hover:bg-dark-200/80 text-white font-medium py-3 px-4 rounded-md transition-colors text-center"
                            >
                                Back to Login
                            </a>
                        </div>
                    </div>
                );

            case "resend":
                return (
                    <div className="text-center">
                        <Mail className="w-16 h-16 text-blue-400 mx-auto mb-4" />
                        <h1 className="text-2xl font-bold mb-4">Verify Your Email</h1>
                        <p className="text-light-200 mb-6">{message}</p>
                        <div className="space-y-3">
                            <button
                                onClick={handleResendVerification}
                                disabled={isResending}
                                className="w-full bg-primary hover:bg-primary/90 disabled:bg-primary/50 disabled:cursor-not-allowed text-black font-semibold py-3 px-4 rounded-md transition-colors flex items-center justify-center gap-2"
                            >
                                {isResending ? (
                                    <>
                                        <RefreshCw className="w-4 h-4 animate-spin" />
                                        Sending...
                                    </>
                                ) : (
                                    <>
                                        <Mail className="w-4 h-4" />
                                        Send Verification Email
                                    </>
                                )}
                            </button>
                            <a
                                href="/login"
                                className="block w-full bg-dark-200 hover:bg-dark-200/80 text-white font-medium py-3 px-4 rounded-md transition-colors text-center"
                            >
                                Back to Login
                            </a>
                        </div>
                    </div>
                );

            default:
                return null;
        }
    };

    return (
        <div className="bg-dark-100 border-dark-200 card-shadow rounded-lg border p-8">
            {renderContent()}
        </div>
    );
};

export default EmailVerification;