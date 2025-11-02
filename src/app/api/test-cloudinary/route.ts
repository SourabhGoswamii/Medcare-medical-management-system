import { NextResponse } from "next/server";
import { v2 as cloudinary } from 'cloudinary';

export async function GET() {
    // Get current environment variables
    const config = {
        cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
        api_key: process.env.CLOUDINARY_API_KEY,
        api_secret: process.env.CLOUDINARY_API_SECRET?.substring(0, 5) + '...' // Only show first 5 chars
    };

    // Log the configuration
    console.log('Environment Variables:', config);

    // Configure Cloudinary
    cloudinary.config({
        cloud_name: String(process.env.CLOUDINARY_CLOUD_NAME),
        api_key: String(process.env.CLOUDINARY_API_KEY),
        api_secret: String(process.env.CLOUDINARY_API_SECRET)
    });

    // Get Cloudinary's current config
    const cloudinaryConfig = cloudinary.config();
    console.log('Cloudinary Config:', {
        ...cloudinaryConfig,
        api_secret: cloudinaryConfig.api_secret?.substring(0, 5) + '...'
    });

    return NextResponse.json({
        envVars: config,
        cloudinaryConfig: {
            ...cloudinaryConfig,
            api_secret: cloudinaryConfig.api_secret?.substring(0, 5) + '...'
        }
    });
}