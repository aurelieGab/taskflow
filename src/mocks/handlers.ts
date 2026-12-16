import { http, HttpResponse } from 'msw/http'
import type { Project } from '@/features/projects/types'
import type { CreateProjectInput } from '@/features/projects/schema'
import type { User } from '@/features/auth/types'
import type { Task, UpdateTaskInput } from '@/features/tasks/types'
import type { LoginInput } from '@/features/auth/schema'
import type { CreateTaskInput } from '@/features/tasks/schema'

const API = import.meta.env.VITE_API_URL

const SESSION_KEY = 'user'

export const saveSession = (user: User) => {
  sessionStorage.setItem(SESSION_KEY, JSON.stringify(user))
}

const loadSession = () => {
  const saved = sessionStorage.getItem(SESSION_KEY)
  if (!saved) return null
  return JSON.parse(saved) as User
}

const removeSession = () => {
  sessionStorage.removeItem(SESSION_KEY)
}

type StoredProject = Omit<Project, 'taskCount' | 'doneTaskCount'>

const projects: StoredProject[] = Array.from({ length: 25 }, (_, i) => ({
  id: String(i + 1),
  name: `TaskFlow ${i + 1}`,
  description: `Description du projet ${i + 1}`,
  createdAt: new Date(2026, 0, i + 1).toISOString(),
}))

const seedTasks = (projectId: string, titles: string[], doneCount: number): Task[] =>
  titles.map((title, i) => ({
    id: `${projectId}-${i + 1}`,
    projectId,
    title,
    done: i < doneCount,
    createdAt: '2026-11-03T09:00:00.000Z',
  }))

const initialTasks: Task[] = [
  ...seedTasks('25', ['Créer la maquette', 'Écrire les tests'], 1),
  ...seedTasks('24', ['Créer la maquette', 'Écrire les tests', 'Configurer le router'], 2),
  ...seedTasks(
    '23',
    ['Créer le composant', 'Écrire les tests', 'Configurer le router', 'Appeler API'],
    2,
  ),
  ...seedTasks('22', ['Créer le composant', 'Écrire les tests', 'Créer le design system'], 2),
  ...seedTasks('21', ['Trier les tâches'], 1),
  ...seedTasks(
    '20',
    ['Nettoyer le code', 'Faire un refacto', 'Écrire les tests', 'Améliorer UX'],
    0,
  ),
]

let tasks: Task[] = [...initialTasks]

const withTaskCounts = (project: StoredProject): Project => {
  const projectTasks = tasks.filter((task) => task.projectId === project.id)
  return {
    ...project,
    taskCount: projectTasks.length,
    doneTaskCount: projectTasks.filter((task) => task.done).length,
  }
}

const users = [
  {
    id: '1',
    email: 'aurelie@taskflow.dev',
    password: 'motdepasse',
    firstName: 'Aurélie',
    lastName: 'Gabai',
  },
]

export const handlers = [
  http.get(`${API}/projects`, () => {
    return HttpResponse.json(projects.map(withTaskCounts))
  }),

  http.post<never, CreateProjectInput>(`${API}/projects`, async ({ request }) => {
    const body = await request.json()

    const newProject: StoredProject = {
      id: crypto.randomUUID(),
      name: body.name,
      description: body.description,
      createdAt: new Date().toISOString(),
    }

    projects.push(newProject)

    return HttpResponse.json(withTaskCounts(newProject), { status: 201 })
  }),

  // POST /login check email and password
  http.post<never, LoginInput>(`${API}/login`, async ({ request }) => {
    const { email, password } = await request.json()

    const user = users.find((u) => u.email === email && u.password === password)

    if (!user) return HttpResponse.json({ message: 'Identifiants invalides' }, { status: 401 })

    const sessionUser: User = {
      id: user.id,
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
    }

    saveSession(sessionUser)

    return HttpResponse.json(sessionUser)
  }),

  //GET /me: who is connected ?
  http.get(`${API}/me`, () => {
    const user = loadSession()
    if (!user) return HttpResponse.json(null, { status: 401 })

    return HttpResponse.json(user)
  }),

  // POST /logout : forget user
  http.post(`${API}/logout`, () => {
    removeSession()
    return new HttpResponse(null, { status: 204 })
  }),

  // Tasks -------------------------------------------------------------
  http.get(`${API}/projects/:projectId/tasks`, ({ params }) => {
    const isExistingProject = projects.some((project) => project.id === params.projectId)

    if (!isExistingProject)
      return HttpResponse.json({ message: "Le projet n'existe pas" }, { status: 404 })

    const projectTasks = tasks.filter((task) => task.projectId === params.projectId)

    return HttpResponse.json(projectTasks)
  }),

  http.post<{ projectId: string }, CreateTaskInput>(
    `${API}/projects/:projectId/tasks`,
    async ({ request, params }) => {
      const body = await request.json()

      const isExistingProject = projects.some((project) => project.id === params.projectId)

      if (!isExistingProject) {
        return HttpResponse.json({ message: "Ce projet n'existe pas" }, { status: 404 })
      }

      const newTask: Task = {
        id: crypto.randomUUID(),
        projectId: params.projectId,
        title: body.title,
        done: false,
        createdAt: new Date().toISOString(),
      }

      tasks.push(newTask)

      return HttpResponse.json(newTask, { status: 201 })
    },
  ),

  http.patch<{ projectId: string; taskId: string }, UpdateTaskInput>(
    `${API}/projects/:projectId/tasks/:taskId`,
    async ({ request, params }) => {
      const body = await request.json()

      const isExistingProject = projects.some((project) => project.id === params.projectId)

      if (!isExistingProject) {
        return HttpResponse.json({ message: "Ce projet n'existe pas" }, { status: 404 })
      }

      const isExistingTask = tasks.some(
        (task) => task.id === params.taskId && task.projectId === params.projectId,
      )

      if (!isExistingTask) {
        return HttpResponse.json({ message: "Cette tâche n'existe pas" }, { status: 404 })
      }

      tasks = tasks.map((task) => (task.id === params.taskId ? { ...task, done: body.done } : task))

      const updatedTask = tasks.find((task) => task.id === params.taskId)

      return HttpResponse.json(updatedTask, { status: 200 })
    },
  ),
]

export function resetSession() {
  removeSession()
}

export function resetTasks() {
  tasks = [...initialTasks]
}
