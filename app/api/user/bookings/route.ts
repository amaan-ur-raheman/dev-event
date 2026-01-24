import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import { Booking, Event } from "@/database";

// GET user bookings
export async function GET(request: NextRequest) {
    try {
        const { searchParams } = new URL(request.url);
        const userId = searchParams.get("userId");

        if (!userId) {
            return NextResponse.json(
                { message: "User ID is required" },
                { status: 400 }
            );
        }

        await connectDB();

        // For now, we'll get bookings by email since our current booking model uses email
        // In a real app, you'd modify the booking model to include userId
        // This is a simplified approach for demonstration
        
        // Get user's email first
        const { User } = await import("@/database");
        const user = await User.findById(userId).select("email");
        
        if (!user) {
            return NextResponse.json(
                { message: "User not found" },
                { status: 404 }
            );
        }

        // Get bookings by user's email and populate event details
        const bookings = await Booking.find({ email: user.email })
            .populate({
                path: 'eventId',
                model: Event,
                select: 'title date time venue image slug'
            })
            .sort({ createdAt: -1 });

        // Transform bookings to include event details
        const transformedBookings = bookings
            .filter(booking => booking.eventId) // Filter out bookings with deleted events
            .map(booking => ({
                id: booking._id,
                eventId: booking.eventId._id,
                eventTitle: booking.eventId.title,
                eventDate: booking.eventId.date,
                eventTime: booking.eventId.time,
                eventVenue: booking.eventId.venue,
                eventImage: booking.eventId.image,
                eventSlug: booking.eventId.slug,
                bookedAt: booking.createdAt,
            }));

        return NextResponse.json({
            bookings: transformedBookings
        });

    } catch (error) {
        console.error("Error fetching user bookings:", error);
        return NextResponse.json(
            { message: "Internal server error" },
            { status: 500 }
        );
    }
}