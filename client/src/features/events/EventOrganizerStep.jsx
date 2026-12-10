import { useFormContext } from 'react-hook-form';
import { Input } from '../../components/Input';

export function EventOrganizerStep() {
  const { register, formState: { errors } } = useFormContext();

  return (
    <div className="space-y-4">
      <Input label="Organizer name" required error={errors.organizerName?.message} {...register('organizerName')} />
      <div className="grid gap-4 sm:grid-cols-2">
        <Input label="Contact email" type="email" required error={errors.contactEmail?.message} {...register('contactEmail')} />
        <Input label="Contact phone" type="tel" required error={errors.contactPhone?.message} {...register('contactPhone')} />
      </div>
    </div>
  );
}
