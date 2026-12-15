import { useCreateTask } from '@/features/tasks/hooks/useCreateTask'
import { createTaskSchema, type CreateTaskInput } from '@/features/tasks/schema'
import { cn } from '@/shared/lib/cn'
import { ApiError } from '@/shared/lib/httpClient'
import { Button } from '@/shared/ui/button'
import { Input } from '@/shared/ui/input'
import { zodResolver } from '@hookform/resolvers/zod'
import { useEffect } from 'react'
import { useForm } from 'react-hook-form'

type AddTaskFormProps = {
  projectId: string
  onCancel: () => void
  className?: string
}
export function AddTaskForm({ projectId, onCancel, className }: AddTaskFormProps) {
  const mutation = useCreateTask(projectId)

  const {
    register,
    handleSubmit,
    reset,
    setFocus,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(createTaskSchema),
    defaultValues: { title: '' },
  })

  const onSubmit = (data: CreateTaskInput) => {
    mutation.mutate(data, {
      onSuccess: () => reset(),
    })
  }

  const errorMessage =
    mutation.error instanceof ApiError && mutation.error.status === 404
      ? "Ce projet n'existe pas"
      : "Impossible d'ajouter la tâche. Réessayez."

  useEffect(() => {
    setFocus('title')
  }, [setFocus])

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className={cn('flex flex-wrap items-start gap-3 border-b border-line px-5 py-3.5', className)}
      onKeyDown={(event) => {
        if (event.key === 'Escape') onCancel()
      }}
    >
      <Input
        label="Nouvelle tâche"
        errorText={errors.title?.message}
        {...register('title')}
        hideLabel
        placeholder="Nom de la nouvelle tâche"
        className="flex-1"
      />
      <Button disabled={mutation.isPending} type="submit">
        {mutation.isPending ? 'Ajout…' : 'Ajouter'}
      </Button>
      <Button onClick={onCancel} variant="secondary">
        Annuler
      </Button>
      {mutation.isError && (
        <p role="alert" className="basis-full rounded-2xl bg-danger-100 p-4 text-danger-700">
          {errorMessage}
        </p>
      )}
    </form>
  )
}
