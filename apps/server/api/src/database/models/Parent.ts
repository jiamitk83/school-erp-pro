import { Schema, model, Document, Types } from 'mongoose';

export interface IParent extends Document {
  schoolId: Types.ObjectId;
  userId?: Types.ObjectId;
  fullName: string;
  email?: string;
  phone: string;
  alternatePhone?: string;
  address?: string;
  occupation?: string;
  linkedStudents?: Types.ObjectId[];
  status: 'active' | 'inactive';
  createdAt: Date;
  updatedAt: Date;
}

const parentSchema = new Schema<IParent>(
  {
    schoolId: {
      type: Schema.Types.ObjectId,
      ref: 'School',
      required: true,
      index: true
    },
    userId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      unique: true,
      sparse: true
    },
    fullName: {
      type: String,
      required: true,
      trim: true,
      maxlength: 100
    },
    email: {
      type: String,
      lowercase: true,
      trim: true
    },
    phone: {
      type: String,
      required: true,
      trim: true
    },
    alternatePhone: {
      type: String,
      trim: true
    },
    address: {
      type: String,
      trim: true
    },
    occupation: {
      type: String,
      trim: true
    },
    linkedStudents: [{
      type: Schema.Types.ObjectId,
      ref: 'Student'
    }],
    status: {
      type: String,
      enum: ['active', 'inactive'],
      default: 'active'
    }
  },
  {
    timestamps: true
  }
);

parentSchema.index({ schoolId: 1, phone: 1 });

export const Parent = model<IParent>('Parent', parentSchema);