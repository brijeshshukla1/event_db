import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button } from '../../components/Button';
import { InlineError } from '../../components/ErrorState';
import { Input } from '../../components/Input';
import { ticketCategorySchema } from './ticketCategorySchema';

export function TicketCategoryForm({ defaultValues, submitLabel, onSubmit, onCancel, isSubmitting, submitError }) {
  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(ticketCategorySchema),
    defaultValues,
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-3" noValidate>
      <div className="grid gap-3 sm:grid-cols-[1fr_10rem]">
        <Input label="Name" placeholder="Student Pass" error={errors.name?.message} {...register('name')} />
        <Input label="Seats" type="number" min={1} error={errors.quantity?.message} {...register('quantity')} />
      </div>
      <InlineError error={submitError} />
      <div className="flex gap-2">
        <Button type="submit" size="sm" isLoading={isSubmitting}>
          {submitLabel}
        </Button>
        {onCancel && (
          <Button variant="ghost" size="sm" onClick={onCancel}>
            Cancel
          </Button>
        )}
      </div>
    </form>
  );
}
