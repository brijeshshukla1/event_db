import { useFormContext } from 'react-hook-form';
import { Input } from '../../components/Input';
import { Textarea } from '../../components/Textarea';

export function EventScheduleStep() {
  const { register, watch, formState: { errors } } = useFormContext();
  const mode = watch('mode');

  return (
    <div className="space-y-6">
      <fieldset className="space-y-4">
        <legend className="mb-2 text-sm font-semibold text-slate-900">When (India Standard Time)</legend>
        <div className="grid gap-4 sm:grid-cols-2">
          <Input label="Starts" type="datetime-local" required error={errors.startsAt?.message} {...register('startsAt')} />
          <Input label="Ends" type="datetime-local" required error={errors.endsAt?.message} {...register('endsAt')} />
        </div>
      </fieldset>

      <fieldset className="space-y-4">
        <legend className="mb-2 text-sm font-semibold text-slate-900">Where</legend>
        {mode === 'online' ? (
          <Input
            label="Meeting link"
            type="url"
            required
            placeholder="https://meet.google.com/..."
            hint="Shown to participants on the event page"
            error={errors.onlineUrl?.message}
            {...register('onlineUrl')}
          />
        ) : (
          <Textarea label="Venue / location" required rows={2} error={errors.venue?.message} {...register('venue')} />
        )}
      </fieldset>

      <fieldset className="space-y-4">
        <legend className="mb-2 text-sm font-semibold text-slate-900">Registration</legend>
        <div className="grid gap-4 sm:grid-cols-2">
          <Input
            label="Opens"
            type="datetime-local"
            required
            error={errors.registrationOpensAt?.message}
            {...register('registrationOpensAt')}
          />
          <Input
            label="Closes"
            type="datetime-local"
            required
            error={errors.registrationClosesAt?.message}
            {...register('registrationClosesAt')}
          />
        </div>
        <Input
          label="Maximum registrations for the event"
          type="number"
          min={1}
          required
          hint="Ticket categories share this limit; registrations stop when either runs out."
          error={errors.maxRegistrations?.message}
          {...register('maxRegistrations')}
        />
      </fieldset>
    </div>
  );
}
