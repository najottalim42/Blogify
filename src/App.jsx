import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import PublicLoyaut from './layouts/PublicLoyaut'
import AuthLoyaut from './layouts/AuthLoyaut'
import AdminLayout from './layouts/AdminLayout'
import AdminPost from './pages/admin/AdminPost'
import Login from './pages/auth/Login'
import CreatePost from './pages/admin/CreatePost'
import Dashboard from './pages/admin/Dashboard'
import Home from './pages/public/Home'
import PageNotFound from './pages/public/PageNotFount'
import PostDetail from './pages/public/PostDetail'
import Post from './pages/public/Post'

const routes = createBrowserRouter([
  {
    element: <PublicLoyaut />,
    children: [
      { index: true, element: <Home /> },
      { path: '/posts', element: <Post /> },
      { path: '/post/:id', element: <PostDetail /> },
    ],
  },
  {
    element: <AuthLoyaut />,
    children: [{ path: '/login', element: <Login /> }],
  },
  {
    path: '/admin',
    element: <AdminLayout />,
    children: [
      { index: true, element: <Dashboard /> },
      { path: 'post', element: <AdminPost /> },
      { path: 'create-post', element: <CreatePost /> },
    ],
  },
  { path: '*', element: <PageNotFound /> },
])

function App() {
  return <RouterProvider router={routes} />
}

export default App
