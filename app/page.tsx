import { isMongoDBConfigured } from "@/lib/mongodb"
import { PostCard } from "@/components/post-card"
import { CreatePostButton } from "@/components/create-post-button"
import { Navigation } from "@/components/navigation"
import { ConfigCheck } from "@/components/config-check"
import { getCurrentUser } from "@/lib/auth"
import { redirect } from "next/navigation"
import { apiClient } from "@/lib/api-client"

export default async function HomePage() {
  // Check if MongoDB is configured
  if (!isMongoDBConfigured()) {
    return <ConfigCheck />
  }

  try {
    const currentUser = await getCurrentUser()

    if (!currentUser) {
      redirect("/login")
    }

    // Fetch all posts
    const { data: postsData, error } = await apiClient.getPosts()

    if (error) {
      console.error("Error fetching posts:", error)
    }

    const posts = postsData?.posts || []

    return (
      <div className="min-h-screen bg-gray-50">
        <Navigation />

        <main className="max-w-2xl mx-auto px-4 py-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Welcome to MiniLinkedIn</h1>
            <p className="text-gray-600">Connect and share with your professional community</p>
          </div>

          <CreatePostButton />

          <div className="space-y-6">
            {posts && posts.length > 0 ? (
              posts.map((post: any) => (
                <PostCard 
                  key={post._id} 
                  post={{
                    id: post._id,
                    content: post.content,
                    created_at: post.createdAt,
                    user_id: post.userId._id
                  }} 
                  author={{
                    full_name: post.userId.fullName,
                    bio: post.userId.bio
                  }} 
                />
              ))
            ) : (
              <div className="text-center py-12">
                <p className="text-gray-500">No posts yet. Be the first to share something!</p>
              </div>
            )}
          </div>
        </main>
      </div>
    )
  } catch (error) {
    console.error("Database connection error:", error)
    return <ConfigCheck />
  }
}