import { Schema, model, Document, Types } from 'mongoose';

export interface IFee extends Document {
  schoolId: Types.ObjectId;
  feeName: string;
  feeCode: string;
  description?: string;
  amount: number;
  frequency: 'monthly' | 'quarterly' | 'annually' | 'one-time';
  classId: Types.ObjectId;
  dueDate?: Date;
  status: 'active' | 'inactive';
  createdAt: Date;
  updatedAt: Date;
}

const feeSchema = new Schema<IFee>(
  {
    schoolId: {
      type: Schema.Types.ObjectId,
      ref: 'School',
      required: true,
      index: true
    },
    feeName: {
      type: String,
      required: true,
      trim: true,
      maxlength: 100
    },
    feeCode: {
      type: String,
      required: true,
      trim: true,
      maxlength: 30
    },
    description: {
      type: String,
      trim: true
    },
    amount: {
      type: Number,
      required: true,
      min: 0
    },
    frequency: {
      type: String,
      enum: ['monthly', 'quarterly', 'annually', 'one-time'],
      required: true
    },
    classId: {
      type: Schema.Types.ObjectId,
      ref: 'Class',
      required: true
    },
    dueDate: {
      type: Date
    },
    status: {
      type: String,
      enum: ['active', 'inactive'],
      default: 'active'
    }
  },
  { timestamps: true }
);

feeSchema.index({ schoolId: 1, feeCode: 1 }, { unique: true });

export const Fee = model<IFee>('Fee', feeSchema);