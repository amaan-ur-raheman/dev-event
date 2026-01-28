"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useSearchParams, useRouter } from "next/navigation";
import { Eye, EyeOff, Mail, Lock } from "lucide-react";

interface FormData {
    email: string;
    password: string;
}

interface FormErrors {
    email?: string;
    password?: string;
    general?: string;
}

const LoginForm = () => {
    const searchParams = useSearchParams();
    const router = useRouter();
    const [formData, setFormData] = useState<FormData>({
        email: "",
        password: "",
    });
    
    const [errors, setErrors] = useState<FormErrors>({});
    const [isLoading, setIsLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [successMessage, setSuccessMessage] = useState("");

    useEffect(() => {
        // Check if user just registered
        if (searchParams.get("registered") === "true") {
            setSuccessMessage("Account created successfully! Please sign in with your credentials.");
        }
    }, [searchParams]);

    const validateForm = (): boolean => {
        const newErrors: FormErrors = {};

        // Email validation
        const emailRegex = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/;
        if (!formData.email.trim()) {
            newErrors.email = "Email is required";
        } else if (!emailRegex.test(formData.email)) {
            newErrors.email = "Please enter a valid email address";
        }

        // Password validation
        if (!formData.password) {
            newErrors.password = "Password is required";
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
        
        // Clear error for this field when user starts typing
        if (errors[name as keyof FormErrors]) {
            setErrors(prev => ({
                ...prev,
                [name]: undefined
            }));
        }

        // Clear success message when user starts typing
        if (successMessage) {
            setSuccessMessage("");
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        
        if (!validateForm()) {
            return;
        }

        setIsLoading(true);
        setErrors({});

        try {
            const response = await fetch("/api/auth/login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    email: formData.email.toLowerCase().trim(),
                    password: formData.password,
                }),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Login failed");
            }

            // Login successful - redirect to dashboard or home
            window.location.href = "/";
            
        } catch (error) {
            setErrors({
                general: error instanceof Error ? error.message : "Login failed. Please try again."
            });
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="bg-dark-100 border-dark-200 card-shadow rounded-lg border p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
                {successMessage && (
                    <div className="bg-green-500/10 border border-green-500/20 rounded-md p-3 text-green-400 text-sm">
                        {successMessage}
                    </div>
                )}

                {errors.general && (
                    <div className="bg-red-500/10 border border-red-500/20 rounded-md p-3 text-red-400 text-sm">
                        {errors.general}
                    </div>
                )}

                {/* Email Field */}
                <div className="space-y-2">
                    <label htmlFor="email" className="block text-sm font-medium text-light-100">
                        Email Address
                    </label>
                    <div className="relative">
                        <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-light-200 w-5 h-5" />
                        <input
                            type="email"
                            id="email"
                            name="email"
                            value={formData.email}
                            onChange={handleInputChange}
                            className={`w-full pl-10 pr-4 py-3 bg-dark-200 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-colors ${
                                errors.email ? "border-red-500" : "border-gray-600"
                            }`}
                            placeholder="Enter your email address"
                            disabled={isLoading}
                        />
                    </div>
                    {errors.email && (
                        <p className="text-red-400 text-sm">{errors.email}</p>
                    )}
                </div>

                {/* Password Field */}
                <div className="space-y-2">
                    <label htmlFor="password" className="block text-sm font-medium text-light-100">
                        Password
                    </label>
                    <div className="relative">
                        <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-light-200 w-5 h-5" />
                        <input
                            type={showPassword ? "text" : "password"}
                            id="password"
                            name="password"
                            value={formData.password}
                            onChange={handleInputChange}
                            className={`w-full pl-10 pr-12 py-3 bg-dark-200 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-colors ${
                                errors.password ? "border-red-500" : "border-gray-600"
                            }`}
                            placeholder="Enter your password"
                            disabled={isLoading}
                        />
                        <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute right-3 top-1/2 transform -translate-y-1/2 text-light-200 hover:text-white transition-colors"
                            disabled={isLoading}
                        >
                            {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                        </button>
                    </div>
                    {errors.password && (
                        <p className="text-red-400 text-sm">{errors.password}</p>
                    )}
                </div>

                {/* Forgot Password Link */}
                <div className="text-right">
                    <Link 
                        href="/forgot-password" 
                        className="text-primary hover:text-primary/80 text-sm font-medium transition-colors"
                    >
                        Forgot your password?
                    </Link>
                </div>

                {/* Submit Button */}
                <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full bg-primary hover:bg-primary/90 disabled:bg-primary/50 disabled:cursor-not-allowed text-black font-semibold py-3 px-4 rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-primary/50"
                >
                    {isLoading ? "Signing In..." : "Sign In"}
                </button>

                {/* Register Link */}
                <div className="text-center">
                    <p className="text-light-200 text-sm">
                        Don&apos;t have an account?{" "}
                        <Link 
                            href="/register" 
                            className="text-primary hover:text-primary/80 font-medium transition-colors"
                        >
                            Create one here
                        </Link>
                    </p>
                </div>
            </form>
        </div>
    );
};

export default LoginForm;