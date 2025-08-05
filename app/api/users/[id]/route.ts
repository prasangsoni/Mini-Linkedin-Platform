import { NextRequest, NextResponse } from 'next/server'
import dbConnect from '@/lib/mongodb'
import User from '@/lib/models/User'
import Post from '@/lib/models/Post'

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await dbConnect()
    
    const userId = params.id

    // Get user profile
    const user = await User.findById(userId).select('-password')
    if (!user) {
      return NextResponse.json(
        { error: 'User not found' },
        { status: 404 }
      )
    }

    // Get user's posts
    const posts = await Post.find({ userId })
      .populate('userId', 'fullName bio')
      .sort({ createdAt: -1 })
      .lean()

    return NextResponse.json({ user, posts })
  } catch (error: any) {
    console.error('Get user profile error:', error)
    return NextResponse.json(
      { error: error.message || 'Internal server error' },
      { status: 500 }
    )
  }
}