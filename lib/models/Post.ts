import mongoose from 'mongoose'

export interface IPost extends mongoose.Document {
  _id: string
  content: string
  userId: mongoose.Types.ObjectId
  createdAt: Date
  updatedAt: Date
}

const PostSchema = new mongoose.Schema<IPost>({
  content: {
    type: String,
    required: [true, 'Content is required'],
    trim: true,
    maxlength: [2000, 'Content cannot be more than 2000 characters'],
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'User ID is required'],
  },
}, {
  timestamps: true,
})

export default mongoose.models.Post || mongoose.model<IPost>('Post', PostSchema)