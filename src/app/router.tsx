import { createBrowserRouter } from 'react-router'
import { ProjectsPage } from '@/routes/ProjectsPage'
import { ProjectDetailPage } from '@/routes/ProjectDetailPage'
import { NotFoundPage } from '@/routes/NotFoundPage'
import { AppLayout } from './AppLayout'
import { ProtectedRoute } from './ProtectedRoute'
import { LoginPage } from '@/routes/LoginPage'
import { PublicLayout } from '@/app/PublicLayout'
import { HomePage } from '@/routes/HomePage'

export const router = createBrowserRouter([
  {
    element: <PublicLayout />,
    children: [
      { path: '/login', element: <LoginPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
  {
    element: <ProtectedRoute />,
    children: [
      {
        element: <AppLayout />,
        children: [
          {
            index: true,
            element: <HomePage />,
          },
          {
            path: '/projects',
            element: <ProjectsPage />,
          },
          {
            path: '/projects/:projectId',
            element: <ProjectDetailPage />,
          },
        ],
      },
    ],
  },
])
