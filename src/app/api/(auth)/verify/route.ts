import dbConnect from "@/lib/dbconnect";
import ProfileModel from "@/models/profile.model";
import User from "@/models/user.model";

export async function GET(request: Request) {
    try {
        await dbConnect();
        const { searchParams } = new URL(request.url);
        const uid = searchParams.get('uid');

        if (!uid) {
            return new Response(JSON.stringify({ success: false, message: 'UID is required' }), { status: 400 });
        }

        const profile = await ProfileModel.findOne({ uid });
        return new Response(JSON.stringify({
            success: true,
            hasProfile: !!profile,
            profile: profile
        }), { status: 200 });
    } catch (error) {
        console.error('Error checking profile:', error);
        return new Response(JSON.stringify({ success: false, message: 'Internal Server Error' }), { status: 500 });
    }
}

export const POST = async (request: Request) => {
    try {
        await dbConnect();
        const {uid, imageUrl, dob, gender, bloodGroup, allergies, chronicConditions, emergencyContacts, address, phone} = await request.json();
        if (!uid || !dob || !gender || !bloodGroup || !allergies || !chronicConditions || !emergencyContacts || emergencyContacts.length === 0 || !address || !phone) {
            return new Response(JSON.stringify({ success: false, message: 'All required fields must be filled' }), { status: 400 });
        }
        
        // Generate enrollment number automatically
        const timestamp = Date.now();
        const randomNum = Math.floor(Math.random() * 10000);
        const enrollmentNumber = `ENR${timestamp}${randomNum}`;

        const newProfile = new ProfileModel({
            uid,
            enrollmentNumber,
            dob: new Date(dob),
            gender,
            address,
            phone,
            allergies,
            chronicConditions,
            bloodGroup,
            emergencyContacts
        });
        await newProfile.save();

        // Update user's isVerified status and image
        const updateData: any = { isVerified: true };
        if (imageUrl && imageUrl.trim() !== '') {
            updateData.image = imageUrl;
        }
        
        await User.findOneAndUpdate(
            { email: uid },
            updateData
        );

        return new Response(JSON.stringify({ success: true, message: 'Profile created successfully' }), { status: 201 });
    }catch (error) {
        console.error('Error creating profile:', error);
        return new Response(JSON.stringify({
            success: false,
            message: error instanceof Error ? error.message : 'Internal Server Error'
        }), { status: 500 });
    }

}