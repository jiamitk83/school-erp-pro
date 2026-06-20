import { Schema, model, Document, Types } from 'mongoose';

export interface IClass extends Document {
  schoolId: Types.ObjectId;
  className: string;
  classCode: string;
  status: 'active' | 'inactive';
  createdAt: Date;
  updatedAt: Date;
}

const classSchema = new Schema<IClass>(
  {
    schoolId: {
      type: Schema.Types.ObjectId,
      ref: 'School',
      required: true,
      index: true
    },
    className: {
      type: String,
      required: true,
      trim: true,
      maxlength: 100
    },
    classCode: {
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

classSchema.index({ schoolId: 1, classCode: 1 }, { unique: true });

export const Class = model<IClass>('Class', classSchema);