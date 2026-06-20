import { Schema, model, Document, Types } from 'mongoose';

export interface IExamination extends Document {
  title: string;
  subjectId: Types.ObjectId;
  academicYearId: Types.ObjectId;
  classId: Types.ObjectId;
  sectionId?: Types.ObjectId;
  scheduledDate: Date;
  status: 'active' | 'inactive';
  createdBy?: Types.ObjectId;
  updatedBy?: Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const examinationSchema = new Schema<IExamination>(
  {
    title: {
      type: String,
      required: true,
      trim: true,
      maxlength: 200
    },
    subjectId: {
      type: Schema.Types.ObjectId,
      ref: 'Subject',
      required: true
    },
    academicYearId: {
      type: Schema.Types.ObjectId,
      ref: 'AcademicYear',
      required: true
    },
    classId: {
      type: Schema.Types.ObjectId,
      ref: 'Class',
      required: true
    },
    sectionId: {
      type: Schema.Types.ObjectId,
      ref: 'Section'
    },
    scheduledDate: {
      type: Date,
      required: true
    },
    status: {
      type: String,
      enum: ['active', 'inactive'],
      default: 'active'
    },
    createdBy: {
      type: Schema.Types.ObjectId,
      ref: 'User'
    },
    updatedBy: {
      type: Schema.Types.ObjectId,
      ref: 'User'
    }
  },
  { timestamps: true }
);

// Prevent duplicates for the same exam for same subject/class/date
examinationSchema.index({ subjectId: 1, classId: 1, sectionId: 1, scheduledDate: 1, academicYearId: 1 });

export const Examination = model<IExamination>('Examination', examinationSchema);

