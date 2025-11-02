import { NextResponse } from "next/server";
import dbConnect from "@/lib/dbconnect";
import Community from "@/models/community.model";

// Sample hardcoded data
const sampleData = {
  medicalNews: [
    {
      title: "New COVID-19 Variant Discovery",
      description: "Scientists have identified a new COVID-19 variant that shows increased transmission rates but milder symptoms.",
      date: new Date("2025-10-01"),
      source: "World Health Organization",
      category: "Infectious Diseases"
    },
    {
      title: "Breakthrough in Cancer Treatment",
      description: "Revolutionary immunotherapy technique shows 90% success rate in early-stage trials.",
      date: new Date("2025-09-28"),
      source: "National Cancer Institute",
      category: "Oncology"
    }
  ],
  governmentSchemes: [
    {
      schemeName: "Ayushman Bharat Yojana",
      description: "Health insurance coverage up to ₹5 lakhs per family per year for secondary and tertiary care hospitalization.",
      eligibility: "Low-income families and economically disadvantaged groups",
      benefits: [
        "Cashless hospitalization",
        "Coverage for pre-existing conditions",
        "No cap on family size"
      ],
      startDate: new Date("2025-01-01"),
      endDate: new Date("2025-12-31"),
      documents: [
        "Aadhar Card",
        "Income Certificate",
        "Ration Card"
      ],
      status: "active"
    },
    {
      schemeName: "Senior Citizen Healthcare Program",
      description: "Comprehensive healthcare support for citizens above 60 years",
      eligibility: "Indian citizens aged 60 and above",
      benefits: [
        "Free health checkups",
        "Medicine subsidies",
        "Specialized geriatric care"
      ],
      startDate: new Date("2025-11-01"),
      endDate: new Date("2026-10-31"),
      documents: [
        "Age Proof",
        "Address Proof",
        "Medical History"
      ],
      status: "upcoming"
    }
  ]
};

export async function GET() {
  try {
    await dbConnect();
    
    // Check if data exists
    const existingData = await Community.findOne({});
    
    if (!existingData) {
      // Initialize with sample data if no data exists
      await Community.create(sampleData);
    }
    
    const communityData = await Community.findOne({});
    return NextResponse.json({ success: true, data: communityData });
    
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Failed to fetch community data" },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    await dbConnect();
    const body = await req.json();
    
    // Handle scheme applications
    if (body.type === "schemeApplication") {
      const existingData = await Community.findOne({});
      existingData.schemeApplications.push(body.application);
      await existingData.save();
      
      return NextResponse.json({
        success: true,
        message: "Application submitted successfully"
      });
    }
    
    return NextResponse.json(
      { success: false, error: "Invalid request type" },
      { status: 400 }
    );
    
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Failed to process request" },
      { status: 500 }
    );
  }
}