import { useEffect } from 'react'
import { useAppDispatch, useAppSelector } from '../../app/hooks'
import { fetchPosts } from '../../features/posts/postsSlice'

function PostsPage() {
  const dispatch = useAppDispatch()
  const { items, status, error } = useAppSelector((state) => state.posts)

  useEffect(() => {
    if (status === 'idle') {
      dispatch(fetchPosts())
    }
  }, [dispatch, status])

  return (
    <main className="min-h-screen bg-slate-100 p-6 text-slate-900">
      <div className="mx-auto max-w-3xl">
        <h1 className="mb-4 text-3xl font-bold">Test App</h1>

        <button
          type="button"
          onClick={() => dispatch(fetchPosts())}
          className="mb-6 rounded-md bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-700"
        >
          Refetch Posts
        </button>

        {status === 'loading' && <p>Loading posts...</p>}
        {status === 'failed' && <p className="text-red-600">Error: {error}</p>}

        {status === 'succeeded' && (
          <ul className="space-y-3">
            {items.map((post) => (
              <li key={post.id} className="rounded-lg bg-white p-4 shadow-sm">
                <h2 className="text-lg font-semibold">{post.title}</h2>
                <p className="mt-1 text-sm text-slate-600">{post.body}</p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </main>
  )
}

export default PostsPage
