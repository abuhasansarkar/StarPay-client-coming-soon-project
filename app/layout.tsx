import type {Metadata} from "next";
import {Geist, Geist_Mono} from "next/font/google";
import "./globals.css";

const geistSans = Geist({
    variable: "--font-geist-sans",
    subsets: ["latin"],
});

const geistMono = Geist_Mono({
    variable: "--font-geist-mono",
    subsets: ["latin"],
});

export const metadata: Metadata = {
    title: "StarPay - Smart POS System for Scandinavia | Coming Soon",
    description:
        "StarPay is the all-in-one smart POS system trusted in Denmark, Sweden, Norway & Finland. Accept all payments including crypto at 0% fees. Best transaction rates in Scandinavia for cafes, barbers, restaurants & retail.",
    keywords: [
        "POS system Scandinavia",
        "payment terminal Denmark",
        "payment terminal Sweden",
        "payment terminal Norway",
        "payment terminal Finland",
        "smart POS system",
        "crypto payments POS",
        "0% crypto fees",
        "best transaction rates Scandinavia",
        "cafe POS system",
        "barber POS system",
        "restaurant payment terminal",
        "retail POS Scandinavia",
        "Nordic payment solutions",
        "StarPay",
        "fintech Scandinavia",
    ],
    authors: [{name: "StarPay"}],
    creator: "StarPay",
    publisher: "StarPay",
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
        url: "https://starpay.com",
        siteName: "StarPay",
        title: "StarPay - Smart POS System for Scandinavia | Coming Soon",
        description:
            "All-in-one smart POS system trusted in Denmark, Sweden, Norway & Finland. Accept all payments at 0% crypto fees and the best transaction rates in Scandinavia.",
        images: [
            {
                url: "/og-image.png",
                width: 1200,
                height: 630,
                alt: "StarPay - Smart POS System for Scandinavia",
            },
        ],
    },
    twitter: {
        card: "summary_large_image",
        title: "StarPay - Smart POS System for Scandinavia | Coming Soon",
        description:
            "All-in-one smart POS system for businesses in Denmark, Sweden, Norway & Finland. 0% crypto fees & best rates.",
        images: ["/og-image.png"],
        creator: "@starpay",
    },
    alternates: {
        canonical: "https://starpay.com",
        languages: {
            "en-US": "https://starpay.com",
            "da-DK": "https://starpay.com/da",
            "sv-SE": "https://starpay.com/sv",
            "nb-NO": "https://starpay.com/no",
            "fi-FI": "https://starpay.com/fi",
        },
    },
    category: "technology",
    verification: {
        google: "your-google-verification-code",
    },
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "Organization",
        name: "StarPay",
        description:
            "All-in-one smart POS system trusted in Denmark, Sweden, Norway & Finland. Accept all payments at 0% crypto fees.",
        url: "https://starpay.com",
        logo: "https://starpay.com/logo.png",
        sameAs: [
            "https://twitter.com/starpay",
            "https://linkedin.com/company/starpay",
            "https://github.com/starpay",
        ],
        areaServed: [
            {
                "@type": "Country",
                name: "Denmark",
            },
            {
                "@type": "Country",
                name: "Sweden",
            },
            {
                "@type": "Country",
                name: "Norway",
            },
            {
                "@type": "Country",
                name: "Finland",
            },
        ],
        knowsAbout: [
            "POS Systems",
            "Payment Processing",
            "Cryptocurrency Payments",
            "Fintech",
        ],
    };

    return (
        <html lang="en">
            <head>
                <link rel="icon" href="/favicon.ico" sizes="any" />
                <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
                <meta name="theme-color" content="#482fea" />
                <meta name="geo.region" content="DK, SE, NO, FI" />
                <meta name="geo.placename" content="Scandinavia" />
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{__html: JSON.stringify(jsonLd)}}
                />
            </head>
            <body
                className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
                {children}
            </body>
        </html>
    );
}
