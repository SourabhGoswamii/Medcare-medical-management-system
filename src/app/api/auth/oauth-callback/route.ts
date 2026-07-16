import { auth } from "@/auth";
import { redirect } from "next/navigation";

export async function GET() {
    try {
        const session = await auth();

        if (!session?.user?.email) {
            return redirect('/signin');
        }

        // Check verification status
        const baseUrl = process.env.NEXTAUTH_URL ?? process.env.AUTH_URL ?? "";
        const verificationResponse = await fetch(`${baseUrl}/api/isverified?email=${session.user.email}`);
        const verificationData = await verificationResponse.json();

        if (verificationData.success) {
            if (verificationData.data.isVerified) {
                return redirect('/dashboard');
            } else {
                return redirect('/verify');
            }
        } else {
            return redirect('/signin');
        }
    } catch (error) {
        console.error('OAuth callback error:', error);
        return redirect('/signin');
    }
}