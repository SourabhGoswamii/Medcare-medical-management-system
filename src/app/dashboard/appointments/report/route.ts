import usermodel from "@/models/user.model";
import dbConnect from "@/lib/dbconnect";
import reportmodel from "@/models/report.model";
export const POST = async (request: Request) => {
    try {
        await dbConnect();
        const {uid,type,fileUrl,issuedBy,issuedAt,validTill,notes,status} = await request.json();
        if (!uid) {
            return new Response(JSON.stringify({ success: false, message: 'UID is required' }), { status: 400 });
        }
        const user = await usermodel.findOne({ uid })
        if (!user) {
            return new Response(JSON.stringify({ success: false, message: 'User not found' }), { status: 404 });
        }

        
        const newreport = new reportmodel({
            uid,type,fileUrl,issuedBy,issuedAt,validTill,notes,status
        })
        await newreport.save();
        return new Response(JSON.stringify({ success: true, message: 'Report created successfully' }), { status: 201 });

    }catch (error) {
        console.error('Error connecting to database:', error);
        return new Response(JSON.stringify({ success: false, message: 'Internal Server Error' }), { status: 500 });
    }
}

export const GET = async (request:Request) =>{
    try {
        await dbConnect();
        const { searchParams } = new URL(request.url);
        const uid = searchParams.get("uid");
        if (!uid) {
            return new Response(JSON.stringify({ success: false, message: 'UID is required' }), { status: 400 });
        }
        const reports = await reportmodel.find({uid});
        return new Response(JSON.stringify({ success: true, message: 'Reports fetched successfully', data: reports }), { status: 200 });
        } catch (error) {
        console.error('Error fetching reports:', error);
        return new Response(JSON.stringify({ success: false, message: 'Internal Server Error' }), { status: 500 });
        }
}


export const DELETE = async (request:Request) =>{
    try {
        await dbConnect();
        const {reportId} = await request.json();
        if (!reportId) {
            return new Response(JSON.stringify({ success: false, message: 'Report ID is required' }), { status: 400 });
        }
        const report = await reportmodel.findById(reportId);
        if (!report) {
            return new Response(JSON.stringify({ success: false, message: 'Report not found' }), { status: 404 });
        }
        await reportmodel.deleteOne({ _id: reportId });
        return new Response(JSON.stringify({ success: true, message: 'Report deleted successfully' }), { status: 200 });
    } catch (error) {
        console.error('Error deleting report:', error);
        return new Response(JSON.stringify({ success: false, message: 'Internal Server Error' }), { status: 500 });
    }
}

export const PUT = async (request:Request) =>{
    try {
        await dbConnect();
        const {reportId,updateData} = await request.json();
        if (!reportId) {
            return new Response(JSON.stringify({ success: false, message: 'Report ID is required' }), { status: 400 });
        }
        if (!updateData || Object.keys(updateData).length === 0) {
            return new Response(JSON.stringify({ success: false, message: 'Update data is required' }), { status: 400 });
        }
        const report = await reportmodel.findById(reportId);
        if (!report) {
            return new Response(JSON.stringify({ success: false, message: 'Report not found' }), { status: 404 });
        }
        await reportmodel.updateOne({ _id: reportId }, { $set: updateData });
        return new Response(JSON.stringify({ success: true, message: 'Report updated successfully' }), { status: 200 });
    } catch (error) {
        console.error('Error updating report:', error);
        return new Response(JSON.stringify({ success: false, message: 'Internal Server Error' }), { status: 500 });
    }
}
