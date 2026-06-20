import { Schema, model, Document } from 'mongoose';

export interface ISchool extends Document {
  name: string;
  code: string;
  address: string;
  phone: string;
  email: string;
  principal?: string;
  logo?: string;
  timezone: string;
  currency: string;
  status: 'active' | 'inactive' | 'suspended';
  createdAt: Date;
  updatedAt: Date;
}

const schoolSchema = new Schema<ISchool>(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      maxlength: 200
    },
    code: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      maxlength: 50
    },
    address: {
      type: String,
      required: true,
      trim: true
    },
    phone: {
      type: String,
      required: true,
      trim: true
    },
    email: {
      type: String,
      required: true,
      lowercase: true,
      trim: true
    },
    principal: {
      type: String,
      trim: true
    },
    logo: {
      type: String
    },
    timezone: {
      type: String,
      default: 'UTC'
    },
    currency: {
      type: String,
      default: 'USD'
    },
    status: {
      type: String,
      enum: ['active', 'inactive', 'suspended'],
      default: 'active'
    }
  },
  {
    timestamps: true
  }
);

schoolSchema.index({ code: 1 }, { unique: true });

export const School = model<ISchool>('School', schoolSchema);