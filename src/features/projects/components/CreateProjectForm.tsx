import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useCreateProject } from '@/features/projects/hooks/useCreateProject'
import { createProjectSchema, type CreateProjectInput } from '@/features/projects/schema'
import { Button } from '@/shared/ui/button'
import { Input } from '@/shared/ui/input'

export function CreateProjectForm() {
  const mutation = useCreateProject()

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(createProjectSchema),
    defaultValues: { name: '', description: '' },
  })

  const onSubmit = (data: CreateProjectInput) => {
    mutation.mutate(data, {
      onSuccess: () => reset(),
    })
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="flex flex-col gap-6 rounded-lg border border-slate-200 bg-white p-4"
    >
      <Input label="Nom" errorText={errors.name?.message} {...register('name')} required />
      <Input
        label="Description (facultatif)"
        errorText={errors.description?.message}
        {...register('description')}
      />
      <Button disabled={mutation.isPending} type="submit" className="self-center">
        {mutation.isPending ? 'Création...' : 'Créer'}
      </Button>
      {mutation.isError && (
        <p role="alert" className="rounded-lg border border-red-200 bg-red-50 p-3 text-red-700">
          Impossible de créer le projet.
        </p>
      )}
    </form>
  )
}
