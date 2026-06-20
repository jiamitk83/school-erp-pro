import { Schema, model, Document, Types } from 'mongoose';

export interface IAuditLog extends Document {
  schoolId?: Types.ObjectId;
  userId?: Types.ObjectId;
  action: string;
  module: string;
  recordId?: string;
  recordType?: string;
  changes?: Record<string, any>;
  ipAddress?: string;
  userAgent?: string;
  createdAt: Date;
}

const auditLogSchema = new Schema<IAuditLog>(
  {
    schoolId: {
      type: Schema.Types.ObjectId,
      ref: 'School',
      index: true
    },
    userId: {
      type: Schema.Types.ObjectId,
      ref: 'User'
    },
    action: {
      type: String,
      required: true,
      trim: true,
      maxlength: 50
    },
    module: {
      type: String,
      required: true,
      trim: true,
      maxlength: 50
    },
    recordId: {
      type: String,
      trim: true
    },
    recordType: {
      type: String,
      trim: true
    },
    changes: {
      type: Schema.Types.Mixed
    },
    ipAddress: {
      type: String,
      trim: true
    },
    userAgent: {
      type: String,
      trim: true
    }
  },
  { timestamps: true }
);

auditLogSchema.index({ schoolId: 1, createdAt: -1 });
auditLogSchema.index({ userId: 1, createdAt: -1 });

export const AuditLog = model<IAuditLog>('AuditLog', auditLogSchema);