import { apiClient } from "@/lib/api-client"
import { PostCard } from "@/components/post-card"
import { Navigation } from "@/components/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { notFound, redirect } from "next/navigation"
import { getCurrentUser } from "@/lib/auth"

interface ProfilePageProps {
  params: {
    id: string
  }
}

export default async function ProfilePage({ params }: ProfilePageProps) {
  const currentUser = await getCurrentUser()

  if (!currentUser) {
    redirect("/login")
  }

  try {
    // Fetch profile information and posts
    const { data, error } = await apiClient.getUserProfile(params.id)

    if (error || !data) {
      notFound()
    }

    const { user: profile, posts } = data
    const isOwnProfile = currentUser.userId === params.id

    return (
      <div className="min-h-screen bg-gray-50">
        <Navigation />

        <main className="max-w-2xl mx-auto px-4 py-8">
          <Card className="mb-8">
            <CardHeader>
              <div className="flex items-center space-x-4">
                <Avatar className="h-16 w-16">
                  <AvatarFallback className="text-lg">{profile.fullName?.charAt(0).toUpperCase() || "U"}</AvatarFallback>
                </Avatar>
                <div>
                  <CardTitle className="text-2xl">{profile.fullName}</CardTitle>
                  <p className="text-gray-600">{profile.email}</p>
                </div>
              </div>
            </CardHeader>
            {profile.bio && (
              <CardContent>
                <p className="text-gray-700">{profile.bio}</p>
              </CardContent>
            )}
          </Card>

          <div className="mb-6">
            <h2 className="text-xl font-semibold text-gray-900">
              {isOwnProfile ? "Your Posts" : `Posts by ${profile.fullName}`}
            </h2>
          </div>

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
                <p className="text-gray-500">
                  {isOwnProfile ? "You haven't posted anything yet." : "This user hasn't posted anything yet."}
                </p>
              </div>
            )}
          </div>
        </main>
      </div>
    )
  } catch (error) {
    console.error("Error loading profile:", error)
    notFound()
  }
}