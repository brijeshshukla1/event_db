import { useFormContext } from 'react-hook-form';
import { Input } from '../../components/Input';
import { useCurrentOrg } from '../auth/useCurrentOrg';

export function EventOrganizerStep() {
  const { register, formState: { errors } } = useFormContext();
  const { data: organization } = useCurrentOrg();

  return (
    <>
      <div className="flex items-center gap-4 rounded bg-card p-[18px]">
        {organization.logoUrl ? (
          <img src={organization.logoUrl} alt="" className="h-12 w-12 shrink-0 rounded-[3px] object-cover" />
        ) : (
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[3px] bg-ink font-display text-[22px] text-paper">
            {organization.name.charAt(0).toUpperCase()}
          </span>
        )}
        <div className="flex min-w-0 flex-col gap-0.5">
          <span className="truncate text-[15px] font-medium">{organization.name}</span>
          <span className="text-[13px] text-muted">Filled in from your organization profile. Change it here only for this event.</span>
        </div>
      </div>
      <Input label="Organizer name shown on the page" error={errors.organizerName?.message} {...register('organizerName')} />
      <div className="grid gap-3.5 sm:grid-cols-2">
        <Input
          label="Contact email"
          type="email"
          hint="Shown on the event page and in confirmation emails."
          error={errors.contactEmail?.message}
          {...register('contactEmail')}
        />
        <Input label="Contact phone" type="tel" className="font-mono" error={errors.contactPhone?.message} {...register('contactPhone')} />
      </div>
    </>
  );
}
