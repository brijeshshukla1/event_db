import { Controller, useFormContext, useWatch } from 'react-hook-form';
import { Input } from '../../components/Input';
import { DateTimeField } from './DateTimeField';
import { EventSectionHeading } from './EventSectionHeading';

export function EventScheduleStep() {
  const { register, control, formState: { errors } } = useFormContext();
  const mode = useWatch({ control, name: 'mode' });

  const dateTimeField = (name, label) => (
    <Controller
      name={name}
      control={control}
      render={({ field }) => (
        <DateTimeField
          id={name}
          label={label}
          value={field.value}
          // Pickers have no blur of their own; marking the field touched lets onTouched validation run.
          onChange={(nextValue) => {
            field.onChange(nextValue);
            field.onBlur();
          }}
          error={errors[name]?.message}
          disablePast
        />
      )}
    />
  );

  return (
    <>
      <section className="flex flex-col gap-4">
        <EventSectionHeading aside="India Standard Time">When</EventSectionHeading>
        <div className="grid gap-3.5 sm:grid-cols-2">
          {dateTimeField('startsAt', 'Starts')}
          {dateTimeField('endsAt', 'Ends')}
        </div>
      </section>

      <section className="flex flex-col gap-4">
        <EventSectionHeading aside={mode === 'online' ? 'Online' : 'In person'}>Where</EventSectionHeading>
        {mode === 'online' ? (
          <Input
            label="Meeting link"
            type="url"
            placeholder="https://meet.google.com/..."
            hint="Shown to participants on the event page."
            error={errors.onlineUrl?.message}
            {...register('onlineUrl')}
          />
        ) : (
          <Input
            label="Venue and address"
            placeholder="Main Auditorium, Plot 11, Techzone IV, Greater Noida"
            hint="Shown on the event page and in the confirmation email."
            error={errors.venue?.message}
            {...register('venue')}
          />
        )}
      </section>

      <section className="flex flex-col gap-4">
        <EventSectionHeading>Registration</EventSectionHeading>
        <div className="grid gap-3.5 sm:grid-cols-2">
          {dateTimeField('registrationOpensAt', 'Opens')}
          {dateTimeField('registrationClosesAt', 'Closes')}
        </div>
        <Input
          label="Total seats"
          type="number"
          min={1}
          className="max-w-48 font-mono"
          error={errors.maxRegistrations?.message}
          {...register('maxRegistrations')}
        />
        <p className="text-[13px] leading-normal text-muted">
          Registrations stop on their own when seats run out or the closing date passes. You split seats into ticket
          categories (General, Student, VIP...) after this.
        </p>
      </section>
    </>
  );
}
