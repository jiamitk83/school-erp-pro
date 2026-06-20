import { Schema, model, Document, Types } from 'mongoose';

export interface ISubject extends Document {
  schoolId: Types.ObjectId;
  classId: Types.ObjectId;
  subjectName: string;
  subjectCode: string;
  teacherId?: Types.ObjectId;
  description?: string;
  status: 'active' | 'inactive';
  createdAt: Date;
  updatedAt: Date;
}

const subjectSchema = new Schema<ISubject>(
  {
    schoolId: {
      type: Schema.Types.ObjectId,
      ref: 'School',
      required: true,
      index: true
    },
    classId: {
      type: Schema.Types.ObjectId,
      ref: 'Class',
      required: true
    },
    subjectName: {
      type: String,
      required: true,
      trim: true,
      maxlength: 120
    },
    subjectCode: {
      type: String,
      required: true,
      trim: true,
      maxlength: 30
    },
    teacherId: {
      type: Schema.Types.ObjectId,
      ref: 'Teacher'
    },
    description: {
      type: String,
      trim: true,
      maxlength: 500
    },
    status: {
      type: String,
      enum: ['active', 'inactive'],
      default: 'active'
    }
  },
  { timestamps: true }
);

subjectSchema.index({ schoolId: 1, classId: 1, subjectName: 1 });
subjectSchema.index({ schoolId: 1, subjectCode: 1 }, { unique: true });

export const Subject = model<ISubject>('Subject', subjectSchema);