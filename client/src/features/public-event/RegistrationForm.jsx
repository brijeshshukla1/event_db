import { useMemo } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { buildRegistrationSchema } from '@shared/buildRegistrationSchema';
import { registerForEvent } from '../../api/publicEvents';
import { InlineError } from '../../components/ErrorState';
import { Field } from '../../components/Field';
import { Input } from '../../components/Input';
import { Spinner } from '../../components/Spinner';
import { DynamicField } from './DynamicField';

export function RegistrationForm({ slug, ticketCategories, formFields, isPreview }) {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  // Same schema the server validates with (decision 10), so both sides agree on every rule.
  const schema = useMemo(() => buildRegistrationSchema(formFields), [formFields]);
  const { register, control, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(schema),
    defaultValues: { ticketCategoryId: ticketCategories.length === 1 ? ticketCategories[0].id : '' },
  });

  const registerMutation = useMutation({
    mutationFn: (registration) => registerForEvent(slug, registration),
    onSuccess: (registration) => navigate(`/event/${slug}/confirmation`, { state: { registration } }),
    // Seat counts may have changed (for example someone took the last seat), so reload them.
    onError: () => queryClient.invalidateQueries({ queryKey: ['publicEvent', slug] }),
  });

  return (
    <form
      onSubmit={handleSubmit((registration) => !isPreview && registerMutation.mutate(registration))}
      className="space-y-5"
      noValidate
    >
      <Field label="Ticket" required error={errors.ticketCategoryId?.message}>
        <div className="grid gap-2 sm:grid-cols-2">
          {ticketCategories.map((ticketCategory) => {
            const isSoldOut = ticketCategory.seatsRemaining <= 0;
            return (
              <label
                key={ticketCategory.id}
                className={`flex items-center gap-3 rounded-lg border p-3 has-[:checked]:border-[var(--brand)] has-[:checked]:ring-1 has-[:checked]:ring-[var(--brand)] ${
                  isSoldOut ? 'cursor-not-allowed bg-slate-50 opacity-60' : 'cursor-pointer bg-white'
                }`}
              >
                <input
                  type="radio"
                  value={ticketCategory.id}
                  disabled={isSoldOut}
                  className="h-4 w-4 accent-[var(--brand)]"
                  {...register('ticketCategoryId')}
                />
                <span>
                  <span className="block font-medium text-slate-900">{ticketCategory.name}</span>
                  <span className="block text-sm text-slate-500">
                    {isSoldOut ? 'Sold out' : `${ticketCategory.seatsRemaining} seats left`}
                  </span>
                </span>
              </label>
            );
          })}
        </div>
      </Field>

      <Input label="Full name" required autoComplete="name" error={errors.fullName?.message} {...register('fullName')} />
      <div className="grid gap-4 sm:grid-cols-2">
        <Input label="Email" type="email" required autoComplete="email" error={errors.email?.message} {...register('email')} />
        <Input label="Phone" type="tel" required autoComplete="tel" error={errors.phone?.message} {...register('phone')} />
      </div>

      {formFields.map((formField) => (
        <DynamicField key={formField.id} formField={formField} register={register} control={control} error={errors.answers?.[formField.id]?.message} />
      ))}

      <InlineError error={registerMutation.error} />
      <button
        type="submit"
        disabled={isPreview || registerMutation.isPending}
        className="flex w-full items-center justify-center gap-2 rounded-md bg-[var(--brand)] px-6 py-3 font-semibold text-white hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {registerMutation.isPending && <Spinner size="sm" />}
        {isPreview ? 'Registration is disabled in preview' : 'Complete registration'}
      </button>
    </form>
  );
}
