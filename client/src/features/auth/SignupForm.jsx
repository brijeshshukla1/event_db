import { Controller, useForm, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { signup } from '../../api/auth';
import { InlineError } from '../../components/ErrorState';
import { authFieldClassName } from './authFieldClassName';
import { AuthInput, AuthLabel, AuthMessage } from './AuthInput';
import { AuthSubmitButton } from './AuthSubmitButton';
import { DESCRIPTION_MAX_LENGTH, signupSchema } from './authSchemas';
import { FormSectionHeading } from './FormSectionHeading';
import { LogoDropzone } from './LogoDropzone';
import { PasswordInput } from './PasswordInput';
import { PasswordStrength } from './PasswordStrength';
import { CURRENT_ORG_KEY } from './useCurrentOrg';

function toFormData(values) {
  const formData = new FormData();
  for (const key of ['name', 'email', 'phone', 'password', 'description']) {
    formData.append(key, values[key]);
  }
  if (values.logo?.[0]) formData.append('logo', values.logo[0]);
  return formData;
}

export function SignupForm() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { register, control, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(signupSchema),
    defaultValues: { name: '', description: '', password: '', logo: null },
  });
  const [name, description, password] = useWatch({ control, name: ['name', 'description', 'password'] });

  const signupMutation = useMutation({
    mutationFn: (values) => signup(toFormData(values)),
    onSuccess: (organization) => {
      queryClient.setQueryData(CURRENT_ORG_KEY, organization);
      navigate('/dashboard', { replace: true });
    },
  });

  const descriptionCounter = (
    <span className={`font-mono text-[11px] ${description.length > DESCRIPTION_MAX_LENGTH ? 'text-ember' : 'text-muted'}`}>
      {description.length} / {DESCRIPTION_MAX_LENGTH}
    </span>
  );

  return (
    <form onSubmit={handleSubmit((values) => signupMutation.mutate(values))} className="space-y-10" noValidate>
      <InlineError error={signupMutation.error} />

      <section className="space-y-6">
        <FormSectionHeading number={1}>Organization</FormSectionHeading>
        <AuthInput
          label="Organization name"
          hint="Shown as the organizer on your event pages."
          error={errors.name?.message}
          {...register('name')}
        />
        <div>
          <AuthLabel htmlFor="description" extra={descriptionCounter}>
            About your organization
          </AuthLabel>
          <textarea
            id="description"
            rows={4}
            aria-invalid={Boolean(errors.description)}
            className={`${authFieldClassName(errors.description)} resize-none leading-relaxed`}
            {...register('description')}
          />
          <AuthMessage error={errors.description?.message} />
        </div>
        <Controller
          name="logo"
          control={control}
          render={({ field }) => (
            <LogoDropzone value={field.value} onChange={field.onChange} organizationName={name} error={errors.logo?.message} />
          )}
        />
      </section>

      <section className="space-y-6">
        <FormSectionHeading number={2}>Contact</FormSectionHeading>
        <div className="grid gap-6 sm:grid-cols-2 sm:gap-5">
          <AuthInput
            label="Work email"
            type="email"
            autoComplete="email"
            hint="You'll log in with this."
            error={errors.email?.message}
            {...register('email')}
          />
          <AuthInput
            label="Phone"
            type="tel"
            autoComplete="tel"
            placeholder="+91 98xxx xxxxx"
            hint="Shown on event pages for queries."
            error={errors.phone?.message}
            {...register('phone')}
          />
        </div>
      </section>

      <section className="space-y-5">
        <FormSectionHeading number={3}>Security</FormSectionHeading>
        <div className="grid gap-6 sm:grid-cols-2 sm:gap-5">
          <PasswordInput label="Password" autoComplete="new-password" error={errors.password?.message} {...register('password')} />
          <PasswordInput
            label="Confirm password"
            autoComplete="new-password"
            placeholder="Type it again"
            error={errors.confirmPassword?.message}
            {...register('confirmPassword')}
          />
        </div>
        <PasswordStrength password={password} />
      </section>

      <div className="space-y-4">
        <AuthSubmitButton isLoading={signupMutation.isPending}>Create organization</AuthSubmitButton>
        <p className="text-[13px] leading-relaxed text-muted">By continuing you agree to the Terms and Privacy Policy.</p>
      </div>
    </form>
  );
}
