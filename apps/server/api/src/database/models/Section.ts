import { Schema, model, Document, Types } from 'mongoose';

export interface ISection extends Document {
  schoolId: Types.ObjectId;
  classId: Types.ObjectId;
  sectionName: string;
  sectionCode: string;
  status: 'active' | 'inactive';
  createdAt: Date;
  updatedAt: Date;
}

const sectionSchema = new Schema<ISection>(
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
    sectionName: {
      type: String,
      required: true,
      trim: true,
      maxlength: 100
    },
    sectionCode: {
      type: String,
      required: true,
      trim: true,
      maxlength: 20
    },
    status: {
      type: String,
      enum: ['active', 'inactive'],
      default: 'active'
    }
  },
  { timestamps: true }
);

sectionSchema.index({ schoolId: 1, sectionCode: 1 }, { unique: true });

export const Section = model<ISection>('Section', sectionSchema);