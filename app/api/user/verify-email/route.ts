import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import { User } from "@/database";
import crypto from "crypto";

// POST - Send verification email
export async function POST(request: NextRequest) {
    try {
        const { userId } = await request.json();

        if (!userId) {
            return NextResponse.json(
                { message: "User ID is required" },
                { status: 400 }
            );
        }

        await connectDB();

        const user = await User.findById(userId);
        if (!user) {
            return NextResponse.json(
                { message: "User not found" },
                { status: 404 }
            );
        }

        if (user.isEmailVerified) {
            return NextResponse.json(
                { message: "Email is already verified" },
                { status: 400 }
            );
        }

        // Generate verification token
        const verificationToken = crypto.randomBytes(32).toString("hex");

        // Update user with verification token
        await User.findByIdAndUpdate(userId, {
            emailVerificationToken: verificationToken,
        });

        // In a real app, you would send an email here
        // For demo purposes, we'll just return the token
        const verificationUrl = `${process.env.NEXT_PUBLIC_BASE_URL}/verify-email?token=${verificationToken}`;

        return NextResponse.json({
            message: "Verification email sent successfully",
            // In production, don't return the token in the response
            verificationUrl: verificationUrl,
        });

    } catch (error) {
        console.error("Error sending verification email:", error);
        return NextResponse.json(
            { message: "Internal server error" },
            { status: 500 }
        );
    }
}

// PUT - Verify email with token
export async function PUT(request: NextRequest) {
    try {
        const { token } = await request.json();

        if (!token) {
            return NextResponse.json(
                { message: "Verification token is required" },
                { status: 400 }
            );
        }

        await connectDB();

        const user = await User.findOne({ emailVerificationToken: token });
        if (!user) {
            return NextResponse.json(
                { message: "Invalid or expired verification token" },
                { status: 400 }
            );
        }

        // Update user as verified and remove token
        await User.findByIdAndUpdate(user._id, {
            isEmailVerified: true,
            $unset: { emailVerificationToken: 1 },
        });

        return NextResponse.json({
            message: "Email verified successfully",
        });

    } catch (error) {
        console.error("Error verifying email:", error);
        return NextResponse.json(
            { message: "Internal server error" },
            { status: 500 }
        );
    }
}