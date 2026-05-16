import mongoose, { Schema, Document } from 'mongoose';

export interface IMovie extends Document {
  title: string;
  description: string;
  videoUrl: string;
  thumbnailUrl: string;
  genre: string[];
  releaseYear: number;
  tmdbId?: string;
  sourceType: 'native' | 'embed';
  createdAt: Date;
}

const MovieSchema: Schema = new Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  videoUrl: { type: String, default: '' },
  thumbnailUrl: { type: String, required: true },
  genre: { type: [String], default: [] },
  releaseYear: { type: Number },
  tmdbId: { type: String },
  sourceType: { type: String, enum: ['native', 'embed'], default: 'native' },
}, { timestamps: true });

export default mongoose.model<IMovie>('Movie', MovieSchema);
