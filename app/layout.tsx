import type { Metadata } from "next";
import { Schibsted_Grotesk, Martian_Mono } from "next/font/google";

import "./globals.css";
import LightRays from "@/components/LightRays";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const schibstedGrotesk = Schibsted_Grotesk({
    variable: "--font-schibsted-grotesk",
    subsets: ["latin"],
});

const martianMono = Martian_Mono({
    variable: "--font-martian-mono",
    subsets: ["latin"],
});

export const metadata: Metadata = {
    metadataBase: new URL("https://devevent.com"),
    title: {
        default: "DevEvent - The Hub for Developer Events",
        template: "%s | DevEvent",
    },
    description:
        "Discover and join the most important developer events, conferences, and meetups. Never miss a tech event that matters to your career.",
    keywords: [
        "developer events",
        "tech conferences",
        "programming meetups",
        "software development",
        "coding events",
    ],
    authors: [{ name: "DevEvent Team" }],
    creator: "DevEvent",
    publisher: "DevEvent",
    robots: {
        index: true,
        follow: true,
        googleBot: {
            index: true,
            follow: true,
            "max-video-preview": -1,
            "max-image-preview": "large",
            "max-snippet": -1,
        },
    },
    openGraph: {
        type: "website",
        locale: "en_US",
        url: "https://devevent.com",
        siteName: "DevEvent",
        title: "DevEvent - The Hub for Developer Events",
        description:
            "Discover and join the most important developer events, conferences, and meetups.",
        images: [
            {
                url: "/og-image.jpg",
                width: 1200,
                height: 630,
                alt: "DevEvent - Developer Events Hub",
            },
        ],
    },
    twitter: {
        card: "summary_large_image",
        title: "DevEvent - The Hub for Developer Events",
        description:
            "Discover and join the most important developer events, conferences, and meetups.",
        images: ["/og-image.jpg"],
    },
    verification: {
        google: "your-google-verification-code",
    },
};

export const viewport = {
    width: "device-width",
    initialScale: 1,
    maximumScale: 1,
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body
                className={`${schibstedGrotesk.variable} ${martianMono.variable} min-h-screen antialiased flex flex-col`}
            >
                <Navbar />

                <div className="absolute inset-0 top-0 z-[-1] min-h-screen">
                    <LightRays
                        raysOrigin="top-center-offset"
                        raysColor="#5dfeca"
                        raysSpeed={0.5}
                        lightSpread={0.9}
                        rayLength={1.4}
                        followMouse={true}
                        mouseInfluence={0.02}
                        noiseAmount={0.0}
                        distortion={0.01}
                    />
                </div>

                <main className="flex-1">{children}</main>
                <Footer />
            </body>
        </html>
    );
}
