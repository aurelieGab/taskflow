export type Task = {
  id: string
  projectId: string
  title: string
  done: boolean
  createdAt: string
}

export type UpdateTaskInput = Pick<Task, 'done'>
