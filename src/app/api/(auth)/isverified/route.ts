import usermodel from "@/models/user.model";
import  dbconnect from "@/lib/dbconnect";

export const GET = async (request: Request) => {
    try {
        await dbconnect();
        const email = new URL(request.url).searchParams.get('email');
        if (!email) {
            return new Response(JSON.stringify({ success: false, message: 'Email query parameter is required' }), { status: 400 });
        }
        const user = await usermodel.findOne({ email });
        if (user) {
            return new Response(JSON.stringify({ success: true, message: 'User verification status fetched', data: { isVerified: user.isVerified } }), { status: 200 });
        } else {
            return new Response(JSON.stringify({ success: false, message: 'User not found' }), { status: 404 });
        }
    } catch (error) {
        console.error('Error connecting to database:', error);
        return new Response(JSON.stringify({ success: false, message: 'Internal Server Error' }), { status: 500 });
    }
}