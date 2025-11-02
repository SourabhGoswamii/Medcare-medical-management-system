import { NextRequest, NextResponse } from "next/server";
import path from "path";
import fs from "fs/promises";

export async function POST(request: NextRequest) {
    try {
        const formData = await request.formData();
        const file = formData.get("file") as File;

        if (!file) {
            return NextResponse.json({
                success: false,
                message: "No file provided"
            }, { status: 400 });
        }

        // Convert File to buffer
        const bytes = await file.arrayBuffer();
        const buffer = Buffer.from(bytes);

        // Create uploads directory if it doesn't exist
        const uploadDir = path.join(process.cwd(), "public/uploads");
        await fs.mkdir(uploadDir, { recursive: true });

        // Generate unique filename
        const uniqueFilename = `${Date.now()}-${file.name}`;
        const filePath = path.join(uploadDir, uniqueFilename);

        // Save file
        await fs.writeFile(filePath, buffer);

        // Generate URL
        const fileUrl = `/uploads/${uniqueFilename}`;

        return NextResponse.json({
            success: true,
            url: fileUrl,
            public_id: uniqueFilename
        });

    } catch (error) {
        console.error("Error uploading file:", error);
        return NextResponse.json({
            success: false,
            message: error instanceof Error ? error.message : "Error uploading file"
        }, { status: 500 });
    }
}