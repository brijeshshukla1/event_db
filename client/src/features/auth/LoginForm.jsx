import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useLocation, useNavigate } from 'react-router-dom';
import { login } from '../../api/auth';
import { InlineError } from '../../components/ErrorState';
import { AuthInput } from './AuthInput';
import { AuthSubmitButton } from './AuthSubmitButton';
import { loginSchema } from './authSchemas';
import { PasswordInput } from './PasswordInput';
import { CURRENT_ORG_KEY } from './useCurrentOrg';

const SUPPORT_EMAIL = 'help@eventdesk.app';

export function LoginForm() {
  const navigate = useNavigate();
  const location = useLocation();
  const queryClient = useQueryClient();
  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(loginSchema),
    defaultValues: { rememberMe: true },
  });

  const loginMutation = useMutation({
    mutationFn: login,
    onSuccess: (organization) => {
      queryClient.setQueryData(CURRENT_ORG_KEY, organization);
      navigate(location.state?.from ?? '/dashboard', { replace: true });
    },
  });

  // There is no reset-password flow yet, so this points at the same support address as the note below.
  const forgotPasswordLink = (
    <a href={`mailto:${SUPPORT_EMAIL}?subject=Password%20reset`} className="text-[13px] text-muted underline hover:text-ink">
      Forgot password?
    </a>
  );

  return (
    <form onSubmit={handleSubmit((credentials) => loginMutation.mutate(credentials))} className="space-y-5" noValidate>
      <InlineError error={loginMutation.error} />
      <AuthInput
        label="Email"
        type="email"
        autoComplete="email"
        placeholder="you@organization.com"
        error={errors.email?.message}
        {...register('email')}
      />
      <PasswordInput
        label="Password"
        labelExtra={forgotPasswordLink}
        autoComplete="current-password"
        error={errors.password?.message}
        {...register('password')}
      />
      <label className="flex cursor-pointer items-center gap-3 pt-1 text-[15px] text-ink">
        <input type="checkbox" className="h-4 w-4 cursor-pointer accent-ink" {...register('rememberMe')} />
        Keep me logged in on this device
      </label>
      <div className="pt-5">
        <AuthSubmitButton isLoading={loginMutation.isPending}>Log in</AuthSubmitButton>
      </div>
      <p className="text-[13px] text-muted">
        Locked out? Write to{' '}
        <a href={`mailto:${SUPPORT_EMAIL}`} className="hover:text-ink hover:underline">
          {SUPPORT_EMAIL}
        </a>{' '}
        &mdash; a human replies.
      </p>
    </form>
  );
}
