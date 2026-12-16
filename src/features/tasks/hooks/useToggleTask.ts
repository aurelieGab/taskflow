import { updateTask } from '@/features/tasks/api/tasksApi'
import type { Task, UpdateTaskInput } from '@/features/tasks/types'
import { useMutation, useQueryClient } from '@tanstack/react-query'

export function useToggleTask(projectId: string, taskId: string) {
  const queryClient = useQueryClient()
  const queryKey = ['tasks', projectId]
  const mutationKey = ['toggleTask', projectId]

  return useMutation({
    mutationKey,
    mutationFn: (input: UpdateTaskInput) => updateTask(projectId, taskId, input),
    onMutate: async (input) => {
      // Cancel any refetch
      await queryClient.cancelQueries({ queryKey })

      //Snapshot the current list
      const previousTasks = queryClient.getQueryData<Task[]>(queryKey)

      // Optimistically update the cache
      queryClient.setQueryData<Task[]>(queryKey, (oldTasks) =>
        oldTasks?.map((task) => (task.id === taskId ? { ...task, done: input.done } : task)),
      )
      // Pass the snaphost to onError, in case we need to roll back
      return { previousTasks }
    },
    onError: (_error, _input, context) => {
      queryClient.setQueryData(queryKey, context?.previousTasks)
    },
    // Always refetch to sync with the server
    onSettled: () => {
      // only refetch when no other toggle is still running
      if (queryClient.isMutating({ mutationKey }) === 1) {
        queryClient.invalidateQueries({ queryKey })
        queryClient.invalidateQueries({ queryKey: ['projects'] })
      }
    },
  })
}
