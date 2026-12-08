import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { useNavigate } from 'react-router'
import { loginSchema, type LoginInput } from '@/features/auth/schema'
import { useLogin } from '@/features/auth/hooks/useLogin'
import { Button } from '@/shared/ui/button'
import { ApiError } from '@/shared/lib/httpClient'
import { Input } from '@/shared/ui/input'

export function LoginForm() {
  const navigate = useNavigate()
  const mutation = useLogin()
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: '', password: '' },
  })

  const onSubmit = (data: LoginInput) => {
    mutation.mutate(data, {
      onSuccess: () => navigate('/projects'),
    })
  }

  const errorMessage =
    mutation.error instanceof ApiError && mutation.error.status === 401
      ? 'Email ou mot de passe incorrect'
      : 'Connexion impossible pour le moment. Réessayez plus tard.'

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="flex flex-col gap-6 rounded-lg border border-slate-200 bg-white p-4"
    >
      <Input
        type="email"
        label="Email"
        autoComplete="email"
        errorText={errors.email?.message}
        {...register('email')}
        required
      />
      <Input
        type="password"
        label="Mot de passe"
        autoComplete="current-password"
        errorText={errors.password?.message}
        {...register('password')}
        required
      />
      <Button type="submit" disabled={mutation.isPending}>
        {mutation.isPending ? 'Connexion...' : 'Se connecter'}
      </Button>
      {mutation.isError && (
        <p role="alert" className="rounded-lg border border-red-200 bg-red-50 p-3 text-red-700">
          {errorMessage}
        </p>
      )}
    </form>
  )
}
