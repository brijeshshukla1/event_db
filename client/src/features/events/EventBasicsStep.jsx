import { useFormContext, useWatch } from 'react-hook-form';
import { inputClassName } from '../../components/inputClassName';
import { Textarea } from '../../components/Textarea';
import { EVENT_CATEGORIES } from './eventSchema';

const DESCRIPTION_MAX = 5000;

// Mirrors server/src/lib/slug.js closely enough for a preview; the server has the final say (it may add -2).
function slugify(text) {
  const slug = text
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return slug || 'your-event';
}

const FORMATS = [
  { value: 'offline', title: 'In person', text: 'A venue and address, shown on the event page.' },
  { value: 'online', title: 'Online', text: 'A meeting link, shown on the event page.' },
];

export function EventBasicsStep({ isCreating }) {
  const { register, control, formState: { errors } } = useFormContext();
  const [name, description] = useWatch({ control, name: ['name', 'description'] });

  return (
    <>
      <div className="flex flex-col gap-2">
        <label htmlFor="name" className="text-[13px] font-medium">
          Event name
        </label>
        <input
          id="name"
          placeholder="TechFest 2027"
          aria-invalid={Boolean(errors.name)}
          className={`${inputClassName(errors.name)} h-[52px]! font-display! text-2xl!`}
          {...register('name')}
        />
        {errors.name ? (
          <p className="text-[13px] text-ember-deep">{errors.name.message}</p>
        ) : (
          isCreating && (
            <span className="break-all font-mono text-[11.5px] text-muted">
              {window.location.host}/event/<span className="text-ember-deep">{slugify(name)}</span>
            </span>
          )
        )}
      </div>

      <fieldset className="flex flex-col gap-2.5">
        <legend className="mb-2.5 text-[13px] font-medium">Category</legend>
        <div className="flex flex-wrap gap-2">
          {Object.entries(EVENT_CATEGORIES).map(([value, label]) => (
            <label key={value} className="cursor-pointer">
              <input type="radio" value={value} className="peer sr-only" {...register('category')} />
              <span className="flex h-10 items-center rounded-[3px] border border-line bg-field px-4 text-sm peer-checked:border-ink peer-checked:bg-ink peer-checked:font-medium peer-checked:text-paper peer-focus-visible:ring-2 peer-focus-visible:ring-ember/40">
                {label}
              </span>
            </label>
          ))}
        </div>
        {errors.category && <p className="text-[13px] text-ember-deep">{errors.category.message}</p>}
      </fieldset>

      <fieldset>
        <legend className="mb-2.5 text-[13px] font-medium">Format</legend>
        <div className="grid gap-3 sm:grid-cols-2">
          {FORMATS.map((format) => (
            <label key={format.value} className="cursor-pointer">
              <input type="radio" value={format.value} className="peer sr-only" {...register('mode')} />
              <span className="flex h-full flex-col gap-1.5 rounded border border-line p-4 peer-checked:border-ink peer-checked:bg-field peer-checked:shadow-[inset_4px_0_0_var(--color-ember)] peer-focus-visible:ring-2 peer-focus-visible:ring-ember/40">
                <span className="text-[15px] font-medium">{format.title}</span>
                <span className="text-[13px] leading-snug text-muted">{format.text}</span>
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="flex flex-col gap-1">
        <span className="self-end font-mono text-[11px] text-muted">
          {description.length} / {DESCRIPTION_MAX}
        </span>
        <Textarea
          label="Description"
          rows={5}
          hint="This becomes the About section of your landing page. You can edit it there later."
          error={errors.description?.message}
          {...register('description')}
        />
      </div>
    </>
  );
}
