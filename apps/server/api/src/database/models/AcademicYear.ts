import { Schema, model, Document, Types } from 'mongoose';

export interface IAcademicYear extends Document {
  schoolId: Types.ObjectId;
  yearName: string;
  startDate: Date;
  endDate: Date;
  status: 'active' | 'inactive';
  createdAt: Date;
  updatedAt: Date;
}

const academicYearSchema = new Schema<IAcademicYear>(
  {
    schoolId: {
      type: Schema.Types.ObjectId,
      ref: 'School',
      required: true,
      index: true
    },
    yearName: {
      type: String,
      required: true,
      trim: true,
      maxlength: 50
    },
    startDate: {
      type: Date,
      required: true
    },
    endDate: {
      type: Date,
      required: true
    },
    status: {
      type: String,
      enum: ['active', 'inactive'],
      default: 'active'
    }
  },
  { timestamps: true }
);

academicYearSchema.index({ schoolId: 1, yearName: 1 }, { unique: true });

export const AcademicYear = model<IAcademicYear>('AcademicYear', academicYearSchema);