import mongoose from 'mongoose';

const kycSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    unique: true
  },
  instituteName: { type: String, required: true },
  role: { type: String, required: true },
  instituteWebsite: { type: String, required: true },
  registrationNumber: { type: String },
  address: {
    street: String,
    city: String,
    state: String,
    country: String,
  },
  officialEmailDomain: { type: String, required: false },
  contactPersonName: { type: String, required: true },
  contactPersonEmail: { type: String, required: true },
  contactPersonPhone: { type: String, required: true },
  numberOfUsersToOnboard: { type: Number, required: true },
  gstOrTaxId: { type: String },
  instituteLogoUrl: { type: String },
  preferredCommunication: {
    type: [String],
    enum: ['email', 'SMS', 'WhatsApp'],
    default: []
  },
  billingInfoAdded: { type: Boolean, default: false },
  acceptedTerms: { type: Boolean, required: true },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
});

kycSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

export default mongoose.models.KYC || mongoose.model('KYC', kycSchema);
