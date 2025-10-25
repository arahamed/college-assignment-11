import mongoose from 'mongoose';

const verificationSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    token: { type: String, required: true },
    createdAt: { type: Date, default: Date.now, expires: '40s' }
  },
  { timestamps: true }
);

const VerificationModel = mongoose.model('Verification', verificationSchema);

export default VerificationModel;
