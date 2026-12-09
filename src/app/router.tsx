import { createBrowserRouter, Navigate } from 'react-router'
import { ProjectsPage } from '@/routes/ProjectsPage'
import { ProjectDetailPage } from '@/routes/ProjectDetailPage'
import { NotFoundPage } from '@/routes/NotFoundPage'
import { AppLayout } from './AppLayout'
import { ProtectedRoute } from './ProtectedRoute'
import { LoginPage } from '@/routes/LoginPage'
import { PublicLayout } from '@/app/PublicLayout'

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
            path: '/',
            element: <Navigate to="projects" replace />,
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
