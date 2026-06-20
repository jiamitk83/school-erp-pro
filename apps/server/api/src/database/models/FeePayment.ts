import { Schema, model, Document, Types } from 'mongoose';

export interface IFeePayment extends Document {
  schoolId: Types.ObjectId;
  feeId: Types.ObjectId;
  studentId: Types.ObjectId;
  amount: number;
  paymentDate: Date;
  paymentMethod: 'cash' | 'card' | 'upi' | 'bank_transfer';
  transactionId?: string;
  status: 'paid' | 'pending' | 'partial' | 'failed';
  remarks?: string;
  collectedBy?: Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const feePaymentSchema = new Schema<IFeePayment>(
  {
    schoolId: {
      type: Schema.Types.ObjectId,
      ref: 'School',
      required: true,
      index: true
    },
    feeId: {
      type: Schema.Types.ObjectId,
      ref: 'Fee',
      required: true
    },
    studentId: {
      type: Schema.Types.ObjectId,
      ref: 'Student',
      required: true
    },
    amount: {
      type: Number,
      required: true,
      min: 0
    },
    paymentDate: {
      type: Date,
      required: true,
      default: Date.now
    },
    paymentMethod: {
      type: String,
      enum: ['cash', 'card', 'upi', 'bank_transfer'],
      required: true
    },
    transactionId: {
      type: String,
      trim: true
    },
    status: {
      type: String,
      enum: ['paid', 'pending', 'partial', 'failed'],
      default: 'paid'
    },
    remarks: {
      type: String,
      trim: true
    },
    collectedBy: {
      type: Schema.Types.ObjectId,
      ref: 'User'
    }
  },
  { timestamps: true }
);

feePaymentSchema.index({ schoolId: 1, studentId: 1 });
feePaymentSchema.index({ paymentDate: 1 });

export const FeePayment = model<IFeePayment>('FeePayment', feePaymentSchema);