import { Schema, model, Document, Types } from 'mongoose';

export interface ITeacher extends Document {
  schoolId: Types.ObjectId;
  userId: Types.ObjectId;
  fullName: string;
  employeeId: string;
  email: string;
  phone?: string;
  gender?: 'male' | 'female' | 'other';
  dateOfBirth?: Date;
  qualification?: string;
  experience?: number;
  subjectIds: Types.ObjectId[];
  classIds: Types.ObjectId[];
  joiningDate?: Date;
  address?: string;
  status: 'active' | 'inactive';
  createdAt: Date;
  updatedAt: Date;
}

const teacherSchema = new Schema<ITeacher>(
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
      required: true,
      unique: true
    },
    fullName: {
      type: String,
      required: true,
      trim: true,
      maxlength: 100
    },
    employeeId: {
      type: String,
      required: true,
      trim: true,
      maxlength: 50
    },
    email: {
      type: String,
      required: true,
      lowercase: true,
      trim: true
    },
    phone: {
      type: String,
      trim: true
    },
    gender: {
      type: String,
      enum: ['male', 'female', 'other']
    },
    dateOfBirth: {
      type: Date
    },
    qualification: {
      type: String,
      trim: true
    },
    experience: {
      type: Number,
      min: 0
    },
    subjectIds: [{
      type: Schema.Types.ObjectId,
      ref: 'Subject'
    }],
    classIds: [{
      type: Schema.Types.ObjectId,
      ref: 'Class'
    }],
    joiningDate: {
      type: Date
    },
    address: {
      type: String,
      trim: true
    },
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

teacherSchema.index({ schoolId: 1, employeeId: 1 }, { unique: true });
teacherSchema.index({ schoolId: 1, email: 1 }, { unique: true });

export const Teacher = model<ITeacher>('Teacher', teacherSchema);