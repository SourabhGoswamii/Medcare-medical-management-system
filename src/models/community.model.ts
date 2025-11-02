import mongoose from "mongoose";

const communitySchema = new mongoose.Schema({
  // Medical News Section
  medicalNews: [{
    title: String,
    description: String,
    date: { type: Date, default: Date.now },
    source: String,
    category: String,
  }],

  // Government Schemes Section
  governmentSchemes: [{
    schemeName: String,
    description: String,
    eligibility: String,
    benefits: [String],
    startDate: Date,
    endDate: Date,
    documents: [String],
    status: {
      type: String,
      enum: ['active', 'upcoming', 'expired'],
      default: 'active'
    }
  }],

  // Scheme Applications
  schemeApplications: [{
    schemeName: String,
    applicantName: String,
    applicantId: String,
    applicationDate: { type: Date, default: Date.now },
    documents: [{
      name: String,
      status: {
        type: String,
        enum: ['pending', 'verified', 'rejected'],
        default: 'pending'
      }
    }],
    status: {
      type: String,
      enum: ['pending', 'approved', 'rejected'],
      default: 'pending'
    },
    remarks: String
  }]
});

const Community = mongoose.models.Community || mongoose.model('Community', communitySchema);

export default Community;