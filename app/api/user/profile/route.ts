import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import { User } from "@/database";

// GET user profile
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

        const user = await User.findById(userId).select("-password");
        if (!user) {
            return NextResponse.json(
                { message: "User not found" },
                { status: 404 }
            );
        }

        return NextResponse.json({
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                isEmailVerified: user.isEmailVerified,
                createdAt: user.createdAt,
            }
        });

    } catch (error) {
        console.error("Error fetching user profile:", error);
        return NextResponse.json(
            { message: "Internal server error" },
            { status: 500 }
        );
    }
}

// UPDATE user profile
export async function PUT(request: NextRequest) {
    try {
        const { userId, name, email } = await request.json();

        if (!userId || !name || !email) {
            return NextResponse.json(
                { message: "User ID, name, and email are required" },
                { status: 400 }
            );
        }

        // Validate name length
        if (name.trim().length < 2) {
            return NextResponse.json(
                { message: "Name must be at least 2 characters long" },
                { status: 400 }
            );
        }

        // Validate email format
        const emailRegex = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/;
        if (!emailRegex.test(email)) {
            return NextResponse.json(
                { message: "Please provide a valid email address" },
                { status: 400 }
            );
        }

        await connectDB();

        // Check if email is already taken by another user
        const existingUser = await User.findOne({ 
            email: email.toLowerCase().trim(),
            _id: { $ne: userId }
        });

        if (existingUser) {
            return NextResponse.json(
                { message: "Email is already taken by another account" },
                { status: 409 }
            );
        }

        // Update user
        const updatedUser = await User.findByIdAndUpdate(
            userId,
            {
                name: name.trim(),
                email: email.toLowerCase().trim(),
            },
            { new: true, runValidators: true }
        ).select("-password");

        if (!updatedUser) {
            return NextResponse.json(
                { message: "User not found" },
                { status: 404 }
            );
        }

        return NextResponse.json({
            message: "Profile updated successfully",
            user: {
                id: updatedUser._id,
                name: updatedUser.name,
                email: updatedUser.email,
                isEmailVerified: updatedUser.isEmailVerified,
                createdAt: updatedUser.createdAt,
            }
        });

    } catch (error) {
        console.error("Error updating user profile:", error);

        // Handle mongoose validation errors
        if (error instanceof Error && error.name === "ValidationError") {
            return NextResponse.json(
                { message: "Invalid input data" },
                { status: 400 }
            );
        }

        return NextResponse.json(
            { message: "Internal server error" },
            { status: 500 }
        );
    }
}