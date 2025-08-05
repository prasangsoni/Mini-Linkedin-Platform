import { NextRequest, NextResponse } from 'next/server'
import dbConnect from '@/lib/mongodb'
import Post from '@/lib/models/Post'
import User from '@/lib/models/User'
import { getCurrentUser } from '@/lib/auth'

export async function GET() {
  try {
    await dbConnect()

    const posts = await Post.find()
      .populate('userId', 'fullName bio')
      .sort({ createdAt: -1 })
      .lean()

    return NextResponse.json({ posts })
  } catch (error: any) {
    console.error('Get posts error:', error)
    return NextResponse.json(
      { error: error.message || 'Internal server error' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    await dbConnect()
    
    const currentUser = await getCurrentUser()
    if (!currentUser) {
      return NextResponse.json(
        { error: 'Authentication required' },
        { status: 401 }
      )
    }

    const { content } = await request.json()

    if (!content || !content.trim()) {
      return NextResponse.json(
        { error: 'Content is required' },
        { status: 400 }
      )
    }

    const post = await Post.create({
      content: content.trim(),
      userId: currentUser.userId,
    })

    const populatedPost = await Post.findById(post._id)
      .populate('userId', 'fullName bio')
      .lean()

    return NextResponse.json(
      { post: populatedPost, message: 'Post created successfully' },
      { status: 201 }
    )
  } catch (error: any) {
    console.error('Create post error:', error)
    return NextResponse.json(
      { error: error.message || 'Internal server error' },
      { status: 500 }
    )
  }
}