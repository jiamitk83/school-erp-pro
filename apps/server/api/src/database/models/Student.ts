import { Schema, model, Document, Types } from 'mongoose';

export interface IStudent extends Document {
  schoolId: Types.ObjectId;
  academicYearId: Types.ObjectId;
  fullName: string;
  admissionNumber: string;
  classId: Types.ObjectId;
  sectionId: Types.ObjectId;
  dateOfBirth: Date;
  gender: 'male' | 'female' | 'other';
  parentName: string;
  parentContact: string;
  address?: string;
  status: 'active' | 'inactive';
  createdAt: Date;
  updatedAt: Date;
}

const studentSchema = new Schema<IStudent>(
  {
    schoolId: {
      type: Schema.Types.ObjectId,
      ref: 'School',
      required: true,
      index: true
    },
    academicYearId: {
      type: Schema.Types.ObjectId,
      ref: 'AcademicYear',
      required: true,
      index: true
    },
    fullName: {
      type: String,
      required: true,
      trim: true,
      maxlength: 100
    },
    admissionNumber: {
      type: String,
      required: true,
      trim: true
    },
    classId: {
      type: Schema.Types.ObjectId,
      ref: 'Class',
      required: true
    },
    sectionId: {
      type: Schema.Types.ObjectId,
      ref: 'Section',
      required: true
    },
    dateOfBirth: {
      type: Date,
      required: true
    },
    gender: {
      type: String,
      enum: ['male', 'female', 'other'],
      required: true
    },
    parentName: {
      type: String,
      required: true,
      trim: true
    },
    parentContact: {
      type: String,
      required: true,
      trim: true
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

studentSchema.index({ schoolId: 1, admissionNumber: 1 }, { unique: true });
studentSchema.index({ schoolId: 1, classId: 1, sectionId: 1 });

export const Student = model<IStudent>('Student', studentSchema);