import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import { Booking } from "@/database";

// DELETE booking (cancel booking)
export async function DELETE(
    request: NextRequest,
    { params }: { params: { id: string } }
) {
    try {
        const bookingId = params.id;

        if (!bookingId) {
            return NextResponse.json(
                { message: "Booking ID is required" },
                { status: 400 }
            );
        }

        await connectDB();

        // Find and delete the booking
        const deletedBooking = await Booking.findByIdAndDelete(bookingId);

        if (!deletedBooking) {
            return NextResponse.json(
                { message: "Booking not found" },
                { status: 404 }
            );
        }

        return NextResponse.json({
            message: "Booking cancelled successfully"
        });

    } catch (error) {
        console.error("Error cancelling booking:", error);
        return NextResponse.json(
            { message: "Internal server error" },
            { status: 500 }
        );
    }
}