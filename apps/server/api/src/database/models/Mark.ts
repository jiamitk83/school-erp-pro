import { Schema, model, Document, Types } from 'mongoose';

export interface IMark extends Document {
  examinationId: Types.ObjectId;
  studentId: Types.ObjectId;
  classId: Types.ObjectId;
  sectionId?: Types.ObjectId;
  subjectId: Types.ObjectId;
  marksObtained: number;
  maxMarks: number;
  remarks?: string;
  status: 'active' | 'inactive';
  createdAt: Date;
  updatedAt: Date;
}

const markSchema = new Schema<IMark>(
  {
    examinationId: {
      type: Schema.Types.ObjectId,
      ref: 'Examination',
      required: true
    },
    studentId: {
      type: Schema.Types.ObjectId,
      ref: 'Student',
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
    subjectId: {
      type: Schema.Types.ObjectId,
      ref: 'Subject',
      required: true
    },
    marksObtained: {
      type: Number,
      required: true,
      min: 0
    },
    maxMarks: {
      type: Number,
      required: true,
      min: 0
    },
    remarks: {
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

// Prevent duplicate marks entries for same exam/student/subject/class/section
markSchema.index(
  {
    examinationId: 1,
    studentId: 1,
    subjectId: 1,
    classId: 1,
    sectionId: 1
  },
  { unique: true }
);

export const Mark = model<IMark>('Mark', markSchema);

