import { createClient } from '@/utils/supabase/server'
import { redirect } from 'next/navigation'
import CreatePost from '@/components/CreatePost'
import PostCard from '@/components/PostCard'

export default async function Home() {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect('/login')
  }

  // Fetch posts with profiles
  const { data: posts } = await supabase
    .from('posts')
    .select('*, profiles(*)')
    .order('created_at', { ascending: false })

  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white">
      {/* Sidebar/Nav */}
      <nav className="fixed top-0 w-full z-50 border-b border-white/10 bg-black/50 backdrop-blur-md">
        <div className="max-w-4xl mx-auto px-4 h-16 flex items-center justify-between">
          <h1 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-blue-400">
            SocialApp
          </h1>
          <div className="flex items-center space-x-4">
            <span className="text-sm text-gray-400">{user.email}</span>
            <form action="/auth/signout" method="post">
              <button className="text-sm text-gray-400 hover:text-white transition-colors">Sign Out</button>
            </form>
          </div>
        </div>
      </nav>

      <div className="max-w-2xl mx-auto pt-24 pb-12 px-4 space-y-8">
        <CreatePost user={user} />

        <div className="space-y-6">
          {posts?.map((post: any) => (
            <PostCard key={post.id} post={post} />
          ))}

          {posts?.length === 0 && (
            <div className="text-center py-12 text-gray-500">
              No posts yet. Be the first to share something!
            </div>
          )}
        </div>
      </div>
    </main>
  )
}
