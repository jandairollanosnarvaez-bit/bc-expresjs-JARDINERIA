import { Schema, model, Document } from 'mongoose';

export interface IService extends Document {
  name: string;
  description?: string;
  price: number;
  duration: number;
  available: boolean;
  createdBy: string;
  createdAt: Date;
  updatedAt: Date;
}

const serviceSchema = new Schema<IService>(
  {
    name: { type: String, required: true, trim: true },
    description: { type: String, trim: true },
    price: { type: Number, required: true, min: 0 },
    duration: { type: Number, required: true, min: 1 },
    available: { type: Boolean, default: true },
    createdBy: { type: String, required: true, index: true },
  },
  { timestamps: true }
);

export const Service = model<IService>('Service', serviceSchema);
