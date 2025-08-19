import mongoose from 'mongoose';

const FundraiserSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    category: { type: String, required: true },
    goal: { type: Number, required: true },
    endDate: { type: Date, required: true },
    description: { type: String, required: true },
    story: { type: String, required: true },
    imageUrl: { type: String }, // stores file path relative to /public
  },
  { timestamps: true }
);

export default mongoose.models.Fundraiser ||
  mongoose.model('Fundraiser', FundraiserSchema);
