import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "../../(auth)/auth/[...nextauth]/options";

export async function GET() {
    try {
        const session = await getServerSession(authOptions);
        
        if (!session?.user?.email) {
            return redirect('/signin');
        }

        // Check verification status
        const verificationResponse = await fetch(`${process.env.NEXTAUTH_URL}/api/isverified?email=${session.user.email}`);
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