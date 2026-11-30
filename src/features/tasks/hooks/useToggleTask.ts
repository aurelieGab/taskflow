import { updateTask } from '@/features/tasks/api/tasksApi'
import type { UpdateTaskInput } from '@/features/tasks/types'
import { useMutation, useQueryClient } from '@tanstack/react-query'

export function useToggleTask(projectId: string, taskId: string) {
  const queryClient = useQueryClient()

  const mutation = useMutation({
    mutationFn: (input: UpdateTaskInput) => updateTask(projectId, taskId, input),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['tasks', projectId] }),
  })

  return mutation
}
