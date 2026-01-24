"use client";

import { useState, useEffect } from "react";
import { User, Calendar, Mail, Edit3, Save, X, Trash2 } from "lucide-react";
import LoadingSpinner from "./LoadingSpinner";

interface UserProfile {
    id: string;
    name: string;
    email: string;
    isEmailVerified: boolean;
    createdAt: string;
}

interface EventBooking {
    id: string;
    eventId: string;
    eventTitle: string;
    eventDate: string;
    eventTime: string;
    eventVenue: string;
    eventImage: string;
    bookedAt: string;
}

const ProfileDashboard = () => {
    const [user, setUser] = useState<UserProfile | null>(null);
    const [bookings, setBookings] = useState<EventBooking[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isEditing, setIsEditing] = useState(false);
    const [editForm, setEditForm] = useState({ name: "", email: "" });
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    useEffect(() => {
        fetchUserData();
    }, []);

    const fetchUserData = async () => {
        try {
            setIsLoading(true);
            
            // In a real app, you'd get the user ID from authentication context/session
            // For now, we'll simulate with localStorage or a mock user
            const mockUserId = "user123"; // This would come from your auth system
            
            const [userResponse, bookingsResponse] = await Promise.all([
                fetch(`/api/user/profile?userId=${mockUserId}`),
                fetch(`/api/user/bookings?userId=${mockUserId}`)
            ]);

            if (userResponse.ok) {
                const userData = await userResponse.json();
                setUser(userData.user);
                setEditForm({ name: userData.user.name, email: userData.user.email });
            }

            if (bookingsResponse.ok) {
                const bookingsData = await bookingsResponse.json();
                setBookings(bookingsData.bookings || []);
            }
        } catch (error) {
            console.error("Error fetching user data:", error);
            setError("Failed to load profile data");
        } finally {
            setIsLoading(false);
        }
    };

    const handleEditToggle = () => {
        if (isEditing) {
            // Reset form if canceling
            setEditForm({ name: user?.name || "", email: user?.email || "" });
        }
        setIsEditing(!isEditing);
        setError("");
        setSuccess("");
    };

    const handleSaveProfile = async () => {
        try {
            setError("");
            setSuccess("");

            const response = await fetch("/api/user/profile", {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    userId: user?.id,
                    name: editForm.name.trim(),
                    email: editForm.email.toLowerCase().trim(),
                }),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Failed to update profile");
            }

            setUser(data.user);
            setIsEditing(false);
            setSuccess("Profile updated successfully!");
        } catch (error) {
            setError(error instanceof Error ? error.message : "Failed to update profile");
        }
    };

    const handleCancelBooking = async (bookingId: string) => {
        if (!confirm("Are you sure you want to cancel this booking?")) {
            return;
        }

        try {
            const response = await fetch(`/api/bookings/${bookingId}`, {
                method: "DELETE",
            });

            if (!response.ok) {
                throw new Error("Failed to cancel booking");
            }

            setBookings(bookings.filter(booking => booking.id !== bookingId));
            setSuccess("Booking cancelled successfully!");
        } catch (error) {
            setError(error instanceof Error ? error.message : "Failed to cancel booking");
        }
    };

    if (isLoading) {
        return (
            <div className="flex-center min-h-[400px]">
                <LoadingSpinner />
            </div>
        );
    }

    if (!user) {
        return (
            <div className="text-center py-12">
                <p className="text-light-200 text-lg mb-4">Please log in to view your profile</p>
                <a href="/login" className="bg-primary hover:bg-primary/90 text-black font-semibold py-2 px-6 rounded-md transition-colors">
                    Sign In
                </a>
            </div>
        );
    }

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

            {/* Profile Information */}
            <div className="bg-dark-100 border-dark-200 card-shadow rounded-lg border p-6">
                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-2xl font-bold flex items-center gap-2">
                        <User className="w-6 h-6" />
                        Profile Information
                    </h2>
                    <button
                        onClick={isEditing ? handleSaveProfile : handleEditToggle}
                        className="flex items-center gap-2 bg-primary hover:bg-primary/90 text-black font-medium py-2 px-4 rounded-md transition-colors"
                    >
                        {isEditing ? (
                            <>
                                <Save className="w-4 h-4" />
                                Save Changes
                            </>
                        ) : (
                            <>
                                <Edit3 className="w-4 h-4" />
                                Edit Profile
                            </>
                        )}
                    </button>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-light-100 mb-2">
                                Full Name
                            </label>
                            {isEditing ? (
                                <input
                                    type="text"
                                    value={editForm.name}
                                    onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                                    className="w-full px-4 py-3 bg-dark-200 border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-colors"
                                    placeholder="Enter your full name"
                                    aria-label="Full name"
                                />
                            ) : (
                                <p className="text-light-200 text-lg">{user.name}</p>
                            )}
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-light-100 mb-2">
                                Email Address
                            </label>
                            {isEditing ? (
                                <input
                                    type="email"
                                    value={editForm.email}
                                    onChange={(e) => setEditForm({ ...editForm, email: e.target.value })}
                                    className="w-full px-4 py-3 bg-dark-200 border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-colors"
                                    placeholder="Enter your email address"
                                    aria-label="Email address"
                                />
                            ) : (
                                <div className="flex items-center gap-2">
                                    <p className="text-light-200 text-lg">{user.email}</p>
                                    {user.isEmailVerified ? (
                                        <span className="bg-green-500/20 text-green-400 text-xs px-2 py-1 rounded-full">
                                            Verified
                                        </span>
                                    ) : (
                                        <span className="bg-yellow-500/20 text-yellow-400 text-xs px-2 py-1 rounded-full">
                                            Unverified
                                        </span>
                                    )}
                                </div>
                            )}
                        </div>
                    </div>

                    <div className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-light-100 mb-2">
                                Member Since
                            </label>
                            <p className="text-light-200 text-lg">
                                {new Date(user.createdAt).toLocaleDateString('en-US', {
                                    year: 'numeric',
                                    month: 'long',
                                    day: 'numeric'
                                })}
                            </p>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-light-100 mb-2">
                                Total Bookings
                            </label>
                            <p className="text-light-200 text-lg">{bookings.length} events</p>
                        </div>
                    </div>
                </div>

                {isEditing && (
                    <div className="mt-6 pt-6 border-t border-gray-700">
                        <button
                            onClick={handleEditToggle}
                            className="flex items-center gap-2 text-light-200 hover:text-white transition-colors"
                        >
                            <X className="w-4 h-4" />
                            Cancel Changes
                        </button>
                    </div>
                )}
            </div>

            {/* Event Bookings */}
            <div className="bg-dark-100 border-dark-200 card-shadow rounded-lg border p-6">
                <h2 className="text-2xl font-bold flex items-center gap-2 mb-6">
                    <Calendar className="w-6 h-6" />
                    Your Event Bookings
                </h2>

                {bookings.length === 0 ? (
                    <div className="text-center py-12">
                        <Calendar className="w-16 h-16 text-light-200 mx-auto mb-4" />
                        <p className="text-light-200 text-lg mb-4">No event bookings yet</p>
                        <a 
                            href="/" 
                            className="bg-primary hover:bg-primary/90 text-black font-semibold py-2 px-6 rounded-md transition-colors"
                        >
                            Explore Events
                        </a>
                    </div>
                ) : (
                    <div className="space-y-4">
                        {bookings.map((booking) => (
                            <div key={booking.id} className="bg-dark-200 rounded-lg p-4 flex items-center justify-between">
                                <div className="flex items-center gap-4">
                                    <img
                                        src={booking.eventImage}
                                        alt={booking.eventTitle}
                                        className="w-16 h-16 rounded-lg object-cover"
                                    />
                                    <div>
                                        <h3 className="font-semibold text-lg mb-1">{booking.eventTitle}</h3>
                                        <div className="text-light-200 text-sm space-y-1">
                                            <p className="flex items-center gap-2">
                                                <Calendar className="w-4 h-4" />
                                                {new Date(booking.eventDate).toLocaleDateString()} at {booking.eventTime}
                                            </p>
                                            <p>{booking.eventVenue}</p>
                                            <p className="text-xs">
                                                Booked on {new Date(booking.bookedAt).toLocaleDateString()}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                                <button
                                    onClick={() => handleCancelBooking(booking.id)}
                                    className="flex items-center gap-2 text-red-400 hover:text-red-300 transition-colors p-2"
                                    title="Cancel Booking"
                                    aria-label={`Cancel booking for ${booking.eventTitle}`}
                                >
                                    <Trash2 className="w-4 h-4" />
                                </button>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default ProfileDashboard;