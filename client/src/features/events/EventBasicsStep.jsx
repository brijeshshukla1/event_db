import { useFormContext } from 'react-hook-form';
import { Input } from '../../components/Input';
import { Select } from '../../components/Select';
import { Textarea } from '../../components/Textarea';
import { EVENT_CATEGORIES } from './eventSchema';

export function EventBasicsStep() {
  const { register, formState: { errors } } = useFormContext();

  return (
    <div className="space-y-4">
      <Input label="Event name" required placeholder="TechFest 2027" error={errors.name?.message} {...register('name')} />
      <div className="grid gap-4 sm:grid-cols-2">
        <Select
          label="Category"
          required
          placeholder="Choose a category"
          options={EVENT_CATEGORIES}
          error={errors.category?.message}
          {...register('category')}
        />
        <Select
          label="Format"
          required
          options={{ offline: 'In person (offline)', online: 'Online' }}
          error={errors.mode?.message}
          {...register('mode')}
        />
      </div>
      <Textarea label="Description" required rows={6} error={errors.description?.message} {...register('description')} />
    </div>
  );
}
