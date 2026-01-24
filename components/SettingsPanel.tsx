"use client";

import { useState } from "react";
import { Settings, Lock, Bell, Eye, EyeOff, Shield, Trash2 } from "lucide-react";

const SettingsPanel = () => {
    const [currentPassword, setCurrentPassword] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [showCurrentPassword, setShowCurrentPassword] = useState(false);
    const [showNewPassword, setShowNewPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [emailNotifications, setEmailNotifications] = useState(true);
    const [eventReminders, setEventReminders] = useState(true);
    const [marketingEmails, setMarketingEmails] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const handlePasswordChange = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");
        setSuccess("");

        if (newPassword !== confirmPassword) {
            setError("New passwords do not match");
            return;
        }

        if (newPassword.length < 8) {
            setError("New password must be at least 8 characters long");
            return;
        }

        if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(newPassword)) {
            setError("New password must contain at least one uppercase letter, one lowercase letter, and one number");
            return;
        }

        setIsLoading(true);

        try {
            const response = await fetch("/api/user/change-password", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    currentPassword,
                    newPassword,
                }),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Failed to change password");
            }

            setSuccess("Password changed successfully!");
            setCurrentPassword("");
            setNewPassword("");
            setConfirmPassword("");
        } catch (error) {
            setError(error instanceof Error ? error.message : "Failed to change password");
        } finally {
            setIsLoading(false);
        }
    };

    const handleNotificationUpdate = async (setting: string, value: boolean) => {
        try {
            const response = await fetch("/api/user/notifications", {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    [setting]: value,
                }),
            });

            if (!response.ok) {
                throw new Error("Failed to update notification settings");
            }

            // Update local state based on the setting
            switch (setting) {
                case "emailNotifications":
                    setEmailNotifications(value);
                    break;
                case "eventReminders":
                    setEventReminders(value);
                    break;
                case "marketingEmails":
                    setMarketingEmails(value);
                    break;
            }
        } catch (error) {
            setError(error instanceof Error ? error.message : "Failed to update settings");
        }
    };

    const handleDeleteAccount = async () => {
        const confirmation = prompt(
            'To delete your account, type "DELETE" in the box below:'
        );

        if (confirmation !== "DELETE") {
            return;
        }

        if (!confirm("Are you absolutely sure? This action cannot be undone.")) {
            return;
        }

        try {
            const response = await fetch("/api/user/delete-account", {
                method: "DELETE",
            });

            if (!response.ok) {
                throw new Error("Failed to delete account");
            }

            // Redirect to home page after successful deletion
            window.location.href = "/";
        } catch (error) {
            setError(error instanceof Error ? error.message : "Failed to delete account");
        }
    };

    return (
        <div className="space-y-8">
            {/* Success/Error Messages */}
            {success && (
                <div className="bg-green-500/10 border border-green-500/20 rounded-md p-3 text-green-400 text-sm">
                    {success}
                </div>
            )}
            {error && (
                <div className="bg-red-500/10 border border-red-500/20 rounded-md p-3 text-red-400 text-sm">
                    {error}
                </div>
            )}

            {/* Password Change */}
            <div className="bg-dark-100 border-dark-200 card-shadow rounded-lg border p-6">
                <h2 className="text-2xl font-bold flex items-center gap-2 mb-6">
                    <Lock className="w-6 h-6" />
                    Change Password
                </h2>

                <form onSubmit={handlePasswordChange} className="space-y-4">
                    <div>
                        <label htmlFor="currentPassword" className="block text-sm font-medium text-light-100 mb-2">
                            Current Password
                        </label>
                        <div className="relative">
                            <input
                                type={showCurrentPassword ? "text" : "password"}
                                id="currentPassword"
                                value={currentPassword}
                                onChange={(e) => setCurrentPassword(e.target.value)}
                                className="w-full pr-12 px-4 py-3 bg-dark-200 border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-colors"
                                required
                                disabled={isLoading}
                            />
                            <button
                                type="button"
                                onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-light-200 hover:text-white transition-colors"
                                disabled={isLoading}
                            >
                                {showCurrentPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                            </button>
                        </div>
                    </div>

                    <div>
                        <label htmlFor="newPassword" className="block text-sm font-medium text-light-100 mb-2">
                            New Password
                        </label>
                        <div className="relative">
                            <input
                                type={showNewPassword ? "text" : "password"}
                                id="newPassword"
                                value={newPassword}
                                onChange={(e) => setNewPassword(e.target.value)}
                                className="w-full pr-12 px-4 py-3 bg-dark-200 border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-colors"
                                required
                                disabled={isLoading}
                            />
                            <button
                                type="button"
                                onClick={() => setShowNewPassword(!showNewPassword)}
                                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-light-200 hover:text-white transition-colors"
                                disabled={isLoading}
                            >
                                {showNewPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                            </button>
                        </div>
                    </div>

                    <div>
                        <label htmlFor="confirmPassword" className="block text-sm font-medium text-light-100 mb-2">
                            Confirm New Password
                        </label>
                        <div className="relative">
                            <input
                                type={showConfirmPassword ? "text" : "password"}
                                id="confirmPassword"
                                value={confirmPassword}
                                onChange={(e) => setConfirmPassword(e.target.value)}
                                className="w-full pr-12 px-4 py-3 bg-dark-200 border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-colors"
                                required
                                disabled={isLoading}
                            />
                            <button
                                type="button"
                                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-light-200 hover:text-white transition-colors"
                                disabled={isLoading}
                            >
                                {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                            </button>
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={isLoading}
                        className="bg-primary hover:bg-primary/90 disabled:bg-primary/50 disabled:cursor-not-allowed text-black font-semibold py-3 px-6 rounded-md transition-colors"
                    >
                        {isLoading ? "Updating..." : "Update Password"}
                    </button>
                </form>
            </div>

            {/* Notification Settings */}
            <div className="bg-dark-100 border-dark-200 card-shadow rounded-lg border p-6">
                <h2 className="text-2xl font-bold flex items-center gap-2 mb-6">
                    <Bell className="w-6 h-6" />
                    Notification Preferences
                </h2>

                <div className="space-y-4">
                    <div className="flex items-center justify-between">
                        <div>
                            <h3 className="font-medium text-light-100">Email Notifications</h3>
                            <p className="text-light-200 text-sm">Receive general email notifications</p>
                        </div>
                        <label className="relative inline-flex items-center cursor-pointer">
                            <span className="sr-only">Toggle email notifications</span>
                            <input
                                type="checkbox"
                                checked={emailNotifications}
                                onChange={(e) => handleNotificationUpdate("emailNotifications", e.target.checked)}
                                className="sr-only peer"
                                aria-describedby="email-notifications-desc"
                            />
                            <div className="w-11 h-6 bg-gray-600 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary/25 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                        </label>
                    </div>

                    <div className="flex items-center justify-between">
                        <div>
                            <h3 className="font-medium text-light-100">Event Reminders</h3>
                            <p className="text-light-200 text-sm">Get reminded about upcoming events you've booked</p>
                        </div>
                        <label className="relative inline-flex items-center cursor-pointer">
                            <span className="sr-only">Toggle event reminders</span>
                            <input
                                type="checkbox"
                                checked={eventReminders}
                                onChange={(e) => handleNotificationUpdate("eventReminders", e.target.checked)}
                                className="sr-only peer"
                                aria-describedby="event-reminders-desc"
                            />
                            <div className="w-11 h-6 bg-gray-600 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary/25 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                        </label>
                    </div>

                    <div className="flex items-center justify-between">
                        <div>
                            <h3 className="font-medium text-light-100">Marketing Emails</h3>
                            <p className="text-light-200 text-sm">Receive updates about new features and events</p>
                        </div>
                        <label className="relative inline-flex items-center cursor-pointer">
                            <span className="sr-only">Toggle marketing emails</span>
                            <input
                                type="checkbox"
                                checked={marketingEmails}
                                onChange={(e) => handleNotificationUpdate("marketingEmails", e.target.checked)}
                                className="sr-only peer"
                                aria-describedby="marketing-emails-desc"
                            />
                            <div className="w-11 h-6 bg-gray-600 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary/25 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                        </label>
                    </div>
                </div>
            </div>

            {/* Danger Zone */}
            <div className="bg-red-500/5 border-red-500/20 card-shadow rounded-lg border p-6">
                <h2 className="text-2xl font-bold flex items-center gap-2 mb-6 text-red-400">
                    <Shield className="w-6 h-6" />
                    Danger Zone
                </h2>

                <div className="space-y-4">
                    <div>
                        <h3 className="font-medium text-light-100 mb-2">Delete Account</h3>
                        <p className="text-light-200 text-sm mb-4">
                            Permanently delete your account and all associated data. This action cannot be undone.
                        </p>
                        <button
                            onClick={handleDeleteAccount}
                            className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white font-semibold py-2 px-4 rounded-md transition-colors"
                        >
                            <Trash2 className="w-4 h-4" />
                            Delete Account
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SettingsPanel;