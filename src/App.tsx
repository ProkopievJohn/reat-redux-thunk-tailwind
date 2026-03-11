import { NavLink, Navigate, Route, Routes } from 'react-router-dom'
import AboutPage from './pages/about/AboutPage'
import PostsPage from './pages/posts/PostsPage'
import SolutionsPage from './pages/solutions/SolutionsPage'

function App() {
  const linkClassName = ({ isActive }: { isActive: boolean }) =>
    `rounded-md px-3 py-2 text-sm font-medium ${
      isActive ? 'bg-blue-600 text-white' : 'text-slate-700 hover:bg-slate-200'
    }`

    

  return (
    <>
      <header className="border-b border-slate-200 bg-white">
        <nav className="mx-auto flex max-w-3xl items-center gap-2 p-4">
          <NavLink to="/posts" className={linkClassName}>
            Posts
          </NavLink>
          <NavLink to="/about" className={linkClassName}>
            About
          </NavLink>
          <NavLink to="/solutions" className={linkClassName}>
            Solutions
          </NavLink>
        </nav>
      </header>

      <Routes>
        <Route path="/" element={<Navigate to="/posts" replace />} />
        <Route path="/posts" element={<PostsPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/fibonacci" element={<Navigate to="/solutions" replace />} />
        <Route path="/solutions" element={<SolutionsPage />} />
      </Routes>
    </>
  )
}

export default App
