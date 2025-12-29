import {NextRequest, NextResponse} from "next/server";
import nodemailer from "nodemailer";
import {promises as fs} from "fs";
import path from "path";

// Email validation regex
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// File path for storing subscribers
const SUBSCRIBERS_FILE = path.join(process.cwd(), "subscribers.json");

interface Subscriber {
    email: string;
    subscribedAt: string;
}

async function getSubscribers(): Promise<Subscriber[]> {
    try {
        const data = await fs.readFile(SUBSCRIBERS_FILE, "utf-8");
        return JSON.parse(data);
    } catch {
        return [];
    }
}

async function saveSubscribers(subscribers: Subscriber[]): Promise<void> {
    await fs.writeFile(SUBSCRIBERS_FILE, JSON.stringify(subscribers, null, 2));
}

export async function POST(request: NextRequest) {
    try {
        const {email} = await request.json();

        // Validate email presence
        if (!email || typeof email !== "string") {
            return NextResponse.json(
                {success: false, message: "Email is required"},
                {status: 400}
            );
        }

        // Trim and lowercase email
        const normalizedEmail = email.trim().toLowerCase();

        // Validate email format
        if (!emailRegex.test(normalizedEmail)) {
            return NextResponse.json(
                {success: false, message: "Please enter a valid email address"},
                {status: 400}
            );
        }

        // Get existing subscribers
        const subscribers = await getSubscribers();

        // Check if email already exists
        const existingSubscriber = subscribers.find(
            (sub) => sub.email === normalizedEmail
        );

        if (existingSubscriber) {
            return NextResponse.json(
                {
                    success: true,
                    message:
                        "You're already subscribed! We'll notify you when we launch.",
                },
                {status: 200}
            );
        }

        // Add new subscriber
        const newSubscriber: Subscriber = {
            email: normalizedEmail,
            subscribedAt: new Date().toISOString(),
        };

        subscribers.push(newSubscriber);
        await saveSubscribers(subscribers);

        // Send notification email to admin
        try {
            const transporter = nodemailer.createTransport({
                service: "gmail",
                auth: {
                    user: process.env.GMAIL_USER || "abuhasansarkar2@gmail.com",
                    pass: process.env.GMAIL_APP_PASSWORD || "nqlxcitiejgddxmz",
                },
            });

            const mailOptions = {
                from: process.env.GMAIL_USER || "abuhasansarkar2@gmail.com",
                to: "abuhasansarkar2@gmail.com",
                subject: `🌟 New StarPay Subscriber!`,
                html: `
                    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background: linear-gradient(135deg, #030014 0%, #1a1a2e 100%); padding: 40px; border-radius: 16px;">
                        <div style="text-align: center; margin-bottom: 30px;">
                            <h1 style="color: #ffffff; margin: 0;">
                                Star<span style="color: #482fea;">Pay</span>
                            </h1>
                            <p style="color: #9d8cff; font-size: 14px; margin-top: 5px;">Coming Soon</p>
                        </div>
                        
                        <div style="background: rgba(72, 47, 234, 0.1); border: 1px solid rgba(72, 47, 234, 0.3); padding: 25px; border-radius: 12px; margin-bottom: 20px;">
                            <h2 style="color: #482fea; margin: 0 0 15px 0; font-size: 18px;">🎉 New Subscriber Alert!</h2>
                            <p style="color: #ffffff; margin: 0; font-size: 16px;">
                                <strong>Email:</strong> ${normalizedEmail}
                            </p>
                            <p style="color: #9d8cff; margin: 10px 0 0 0; font-size: 14px;">
                                Subscribed at: ${new Date().toLocaleString()}
                            </p>
                        </div>
                        
                        <div style="background: rgba(16, 185, 129, 0.1); border: 1px solid rgba(16, 185, 129, 0.3); padding: 15px; border-radius: 8px;">
                            <p style="color: #10b981; margin: 0; font-size: 14px;">
                                📊 Total Subscribers: <strong>${
                                    subscribers.length
                                }</strong>
                            </p>
                        </div>
                        
                        <hr style="border: none; border-top: 1px solid rgba(255,255,255,0.1); margin: 30px 0;">
                        
                        <p style="color: #6b7280; font-size: 12px; text-align: center; margin: 0;">
                            This notification was sent from the StarPay Coming Soon page.
                        </p>
                    </div>
                `,
            };

            await transporter.sendMail(mailOptions);
        } catch (emailError) {
            // Log email error but don't fail the subscription
            console.error("Failed to send notification email:", emailError);
        }

        return NextResponse.json(
            {
                success: true,
                message:
                    "Thanks for subscribing! We'll notify you when we launch.",
            },
            {status: 201}
        );
    } catch (error) {
        console.error("Subscription error:", error);
        return NextResponse.json(
            {
                success: false,
                message: "Something went wrong. Please try again.",
            },
            {status: 500}
        );
    }
}

export async function GET() {
    try {
        const subscribers = await getSubscribers();
        return NextResponse.json({
            success: true,
            count: subscribers.length,
        });
    } catch {
        return NextResponse.json(
            {success: false, message: "Failed to get subscriber count"},
            {status: 500}
        );
    }
}
